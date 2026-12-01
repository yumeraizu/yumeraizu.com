// 번역 문구 (한국어는 HTML 본문에 직접 작성되어 있음)
var T = {
  "ja": {
    "mh": "ホーム",
      "n1": "紹介",
    "n2": "代表",
    "n3": "お問い合わせ",
    "n4": "ニュース",
    "nh": "最新のお知らせ",
    "nm": "すべてのお知らせを見る",
    "ne": "まだお知らせはありません。",
    "nr": "お知らせを読み込めませんでした。しばらくしてからもう一度お試しください。",
    "b1": "会社紹介",
    "b2": "お問い合わせ",
    "p1": "<b>YUMERAIZU（ユメライズ）</b>は、ゲーム、バーチャルエンターテインメント、デザインなど、多様なコンテンツ産業を横断し、グローバル市場を舞台に新たな可能性を切り拓くクリエイティブ企業です。",
    "ah": "私たちが創る世界",
    "p2": "独創的なアイデアと多彩なコンテンツを通じて、国境や言語の壁を越え、世界中の人々に新しい体験を届けたいと考えています。ゲームの中で広がる無限の冒険、バーチャルの世界で出会う新しいご縁、そして創造的なデザインやIPから生まれる特別な価値まで。私たちは、想像力が生み出せるあらゆる可能性に挑戦します。",
    "p3": "単調な日常に新しい楽しさを加え、現実を超えたさまざまな世界と体験を届けること。さらに、人々の記憶に長く残るコンテンツと文化を築いていくことが、YUMERAIZUの目標であり、信条です。",
    "p4": "<b>YUMERAIZU（ユメライズ／夢ライズ）</b>という名前は、「夢」を意味する<b>YUME</b>と、「昇る」を意味する<b>RISE</b>に由来します。夢が昇る、という想いが込められており、<b>YUMERISE</b>とも表記します。",
    "st": "<strong>夢を思い描くだけでなく、その夢を現実に</strong>変えていきます。",
    "cr": "代表",
    "cn": "ジャン・ユンチャン",
    "ch": "一緒に夢を現実へ",
    "cc": "提携・コラボ・ご支援のお問い合わせは下記のメールまでお送りください。",
    "mt": "お問い合わせを送る",
    "ln": "お名前",
    "le": "返信用メールアドレス",
    "lm": "お問い合わせ内容",
    "nt": "ボタンを押すとメール作成画面が開きます。内容を確認して送信してください。",
    "bm": "メールアプリで送る",
    "bg": "Gmailで送る",
    "now": "現",
    "prev": "前",
    "cl": "経歴",
    "c1": "YUMERAIZU GROUP 創設者",
    "c2": "YUMERAIZU KR 代表取締役",
    "c3": "YUMERAIZU JP 統括取締役",
    "c4": "NEXAZ GROUP 統括取締役",
    "c5": "NEXAZ KR 役員",
    "c6": "PLAXIS GAMES 統括取締役"
  },
  "en": {
    "mh": "Home",
      "n1": "About",
    "n2": "CEO",
    "n3": "Contact",
    "n4": "News",
    "nh": "Latest news",
    "nm": "All news",
    "ne": "No news yet.",
    "nr": "Couldn’t load the news. Please try again later.",
    "b1": "About us",
    "b2": "Contact us",
    "p1": "<b>YUMERAIZU (ユメライズ)</b> is a creative company spanning games, virtual entertainment, design and more, creating new possibilities on the global stage.",
    "ah": "The worlds we create",
    "p2": "Through original ideas and diverse content, we want to break down barriers of borders and language and offer new experiences to people around the world. From limitless adventures inside games, to new connections in virtual worlds, to the special value created through inventive design and IP, we take on every possibility imagination can create.",
    "p3": "Our goal and our motto is to add new joy to everyday routines, offer worlds and experiences beyond reality, and go on to build content and culture that stays in people’s memories for a long time.",
    "p4": "<b>YUMERAIZU (ユメライズ / 夢ライズ)</b> comes from <b>YUME</b> (夢, “dream” in Japanese) and <b>RISE</b>. It carries the idea of a dream rising, and is also written <b>YUMERISE</b>.",
    "st": "<strong>We go beyond imagining dreams — we turn them into reality.</strong>",
    "cr": "CEO",
    "cn": "Jang YoonChan",
    "ch": "Let’s turn dreams into reality together",
    "cc": "For partnerships, collaborations, or sponsorship, email us below.",
    "mt": "Send a message",
    "ln": "Name",
    "le": "Your email",
    "lm": "Message",
    "nt": "This opens a ready-to-send email. Review it, then hit send.",
    "bm": "Send with mail app",
    "bg": "Send with Gmail",
    "now": "Now",
    "prev": "Prev",
    "cl": "Career",
    "c1": "Founder, YUMERAIZU GROUP",
    "c2": "Representative Director, YUMERAIZU KR",
    "c3": "General Director, YUMERAIZU JP",
    "c4": "General Director, NEXAZ GROUP",
    "c5": "Executive, NEXAZ KR",
    "c6": "General Director, PLAXIS GAMES"
  }
};

var els = document.querySelectorAll("[data-k]");
var btns = document.querySelectorAll("[data-l]");

// 언어별 탭 제목
var TITLES = {
  ko: "유메라이즈 YUMERAIZU | ユメライズ 夢ライズ | 게임·버추얼 엔터테인먼트 크리에이티브 기업",
  ja: "ユメライズ YUMERAIZU | 유메라이즈 夢ライズ | ゲーム・バーチャルエンターテインメント",
  en: "YUMERAIZU (유메라이즈 / ユメライズ) | Games, Virtual Entertainment & Design"
};

var PAGE = document.body.dataset.page;
var TITLES_NEWS = {
  ko: "뉴스 | 유메라이즈 YUMERAIZU",
  ja: "ニュース | ユメライズ YUMERAIZU",
  en: "News | YUMERAIZU"
};
var TITLES_CEO = {
  ko: "장윤찬 대표 | 유메라이즈 YUMERAIZU",
  ja: "ジャン・ユンチャン 代表 | ユメライズ YUMERAIZU",
  en: "Jang YoonChan, Founder | YUMERAIZU"
};

// 한국어 원문을 저장해 두었다가 KO 버튼을 누르면 복원
els.forEach(function (e) {
  e.dataset.ko = e.innerHTML;
});

function setLang(l) {
  document.documentElement.lang = l;
  document.title = (PAGE === "ceo" ? TITLES_CEO : PAGE === "news" ? TITLES_NEWS : TITLES)[l];
  els.forEach(function (e) {
    e.innerHTML = l === "ko" ? e.dataset.ko : T[l][e.dataset.k];
  });
  btns.forEach(function (b) {
    b.setAttribute("aria-pressed", b.dataset.l === l);
  });
  try { localStorage.setItem("yr-lang", l); } catch (e) {}
  if (window.onLang) window.onLang(l);
}

btns.forEach(function (b) {
  b.addEventListener("click", function () { setLang(b.dataset.l); });
});

// 기본 언어는 한국어 (방문자가 직접 고른 언어가 저장되어 있으면 그 언어 사용)
var saved = null;
try { saved = localStorage.getItem("yr-lang"); } catch (e) {}
var start = saved || "ko";
if (start !== "ko") setLang(start);
// 문의 메일 작성 창
var TO = "support@yumeraizu.kro.kr";
var dlg = document.getElementById("mail");
var form = document.getElementById("mf");

document.getElementById("mail-open").addEventListener("click", function () {
  if (dlg.showModal) dlg.showModal();
  else location.href = "mailto:" + TO;
});
document.getElementById("mail-close").addEventListener("click", function () {
  dlg.close();
});

// 입력 내용으로 제목과 본문 만들기
function draft() {
  var n = document.getElementById("mn").value.trim();
  var e = document.getElementById("me").value.trim();
  var m = document.getElementById("mm").value.trim();
  return {
    subject: "[YUMERAIZU] Inquiry from " + n,
    body: m + "\n\n---\n" + n + " (" + e + ")"
  };
}

// 기본 메일 앱으로 보내기
document.getElementById("mapp").addEventListener("click", function () {
  if (!form.reportValidity()) return;
  var d = draft();
  location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body);
});

// Gmail 작성 화면으로 보내기
document.getElementById("mgm").addEventListener("click", function () {
  if (!form.reportValidity()) return;
  var d = draft();
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + TO + "&su=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body), "_blank", "noopener");
});

// 모바일 메뉴 열기/닫기
var side = document.getElementById("side");
var burger = document.getElementById("burger");
var scrim = document.getElementById("scrim");

function toggleMenu(open) {
  side.classList.toggle("open", open);
  scrim.classList.toggle("show", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", function () { toggleMenu(!side.classList.contains("open")); });
scrim.addEventListener("click", function () { toggleMenu(false); });
side.querySelectorAll("nav a").forEach(function (a) {
  a.addEventListener("click", function () { toggleMenu(false); });
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggleMenu(false); });
