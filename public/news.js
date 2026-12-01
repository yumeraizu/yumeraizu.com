// 뉴스 불러와서 그리기 (index의 최신 소식 / news.html 전체 목록 공용)
(function () {
  var list = document.getElementById("news-list");
  if (!list) return;
  var home = list.dataset.mode === "home";
  var box = document.getElementById("news");
  var empty = document.getElementById("news-empty");
  var err = document.getElementById("news-err");
  var items = null;

  function lang() { return document.documentElement.lang || "ko"; }
  function pick(it, f) {
    var l = lang();
    return (l === "ko" ? it[f] : (it[f + "_" + l] || it[f])) || "";
  }
  function fmt(s) {
    var d = new Date(String(s).replace(" ", "T") + "Z");
    if (isNaN(d)) return "";
    var loc = { ko: "ko-KR", ja: "ja-JP", en: "en-US" }[lang()] || "ko-KR";
    return d.toLocaleDateString(loc, { year: "numeric", month: "2-digit", day: "2-digit" });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function render() {
    if (items === null) return;
    list.textContent = "";
    if (empty) empty.hidden = items.length > 0;
    if (home && box) box.hidden = items.length === 0;
    items.forEach(function (it) {
      var a = el(home ? "a" : "article", "news-item");
      if (home) a.href = "/news.html#n" + it.id; else a.id = "n" + it.id;
      a.appendChild(el("time", "", fmt(it.created_at)));
      a.appendChild(el("h3", "", pick(it, "title")));
      var body = pick(it, "body");
      if (home) a.appendChild(el("p", "news-ex", body.length > 90 ? body.slice(0, 90) + "…" : body));
      else a.appendChild(el("p", "news-body", body));
      list.appendChild(a);
    });
    if (!home && location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView();
    }
  }

  window.onLang = render; // 언어 버튼을 누르면 다시 그림

  fetch("/api/news?limit=" + (home ? 3 : 50))
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (d) { items = d; render(); })
    .catch(function () {
      if (home) return; // 홈에서는 실패하면 섹션을 숨긴 채로 둠
      if (err) err.hidden = false;
    });
})();
