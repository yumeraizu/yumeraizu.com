const FIELDS = ["title", "body", "title_ja", "body_ja", "title_en", "body_en"];
const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

function clean(o) {
  const out = {};
  for (const k of FIELDS) out[k] = typeof o[k] === "string" ? o[k].trim() : "";
  return out;
}
function valid(o) {
  if (!o.title || !o.body) return false;
  return FIELDS.every((k) => o[k].length <= (k.startsWith("title") ? 200 : 20000));
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;

    // 공개: 뉴스 목록 (index, news 페이지가 사용)
    if (p === "/api/news" && req.method === "GET") {
      const limit = Math.min(Math.max(parseInt(url.searchParams.get("limit")) || 50, 1), 200);
      const { results } = await env.DB.prepare(
        "SELECT id,title,body,title_ja,body_ja,title_en,body_en,created_at FROM news ORDER BY id DESC LIMIT ?"
      ).bind(limit).all();
      return json(results);
    }

    // 관리자: 작성/수정/삭제 (Cloudflare Access 뒤에서만 호출됨)
    if (p === "/api/admin/news") {
      // Access를 거치면 이 헤더가 항상 붙음. 없으면 Access 설정이 빠진 것이므로 차단(fail-closed)
      if (!req.headers.get("Cf-Access-Jwt-Assertion")) return json({ error: "unauthorized" }, 401);
      const id = parseInt(url.searchParams.get("id"));

      if (req.method === "POST" || req.method === "PUT") {
        let data;
        try { data = clean(await req.json()); } catch { return json({ error: "bad json" }, 400); }
        if (!valid(data)) return json({ error: "제목·본문을 확인해 주세요" }, 400);
        const v = FIELDS.map((k) => data[k]);
        if (req.method === "POST") {
          const r = await env.DB.prepare(
            "INSERT INTO news (title,body,title_ja,body_ja,title_en,body_en) VALUES (?,?,?,?,?,?)"
          ).bind(...v).run();
          return json({ ok: true, id: r.meta.last_row_id });
        }
        if (!id) return json({ error: "id required" }, 400);
        await env.DB.prepare(
          "UPDATE news SET title=?,body=?,title_ja=?,body_ja=?,title_en=?,body_en=? WHERE id=?"
        ).bind(...v, id).run();
        return json({ ok: true });
      }
      if (req.method === "DELETE") {
        if (!id) return json({ error: "id required" }, 400);
        await env.DB.prepare("DELETE FROM news WHERE id=?").bind(id).run();
        return json({ ok: true });
      }
      return json({ error: "method not allowed" }, 405);
    }

    if (p.startsWith("/api/")) return json({ error: "not found" }, 404);
    return env.ASSETS.fetch(req);
  },
};
