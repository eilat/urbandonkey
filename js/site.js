const WORK = [
  { f: "brand", title: "משק 52", sub: "מיתוג למשק משפחתי ולשמן זית", thumb: "meshek52-pots.jpg",
    imgs: ["meshek52-logo.jpg", "meshek52-board.jpg", "meshek52-pots.jpg"] },
  { f: "brand", title: "סודות העונה", sub: "אריזות לחבילות טיפוח עונתיות: חורף, קיץ וסתיו", thumb: "box-summer.jpg",
    imgs: ["box-summer.jpg", "box-winter.jpg", "box-autumn.jpg", "box-label.jpg"] },
  { f: "web", title: "BullTech", sub: "אתר וקטלוג מוצרים לחברה בתחום הרפתות", thumb: "bulltech.jpg",
    imgs: ["bulltech.jpg", "bulltech-2.jpg"], link: ["לאתר של BullTech", "https://bulltech.co.il/"] },
  { f: "brand", title: "צלם של פעם", sub: "לוגו, כרטיס ביקור ושפה לצלם אירועים", thumb: "zalm.jpg",
    imgs: ["zalm.jpg"] },
  { f: "web", title: "סוכנות ביטוח", sub: "אפיון ועיצוב של האתר המלא", thumb: "insurance.jpg",
    imgs: ["insurance.jpg", "insurance-2.jpg"] },
  { f: "brand", title: "הנקודה ה 12", sub: "לוגו וכרטיס ביקור לעסק של תרבות אירוח", thumb: "nekuda.jpg",
    imgs: ["nekuda.jpg"] },
  { f: "web", title: "HealNavigator", sub: "מיתוג, אפיון ועיצוב לאתר מרפאות", thumb: "healnav-site.jpg",
    imgs: ["healnav-site.jpg", "healnav-brand.jpg"] },
  { f: "brand", title: "משחק קופסה ממותג", sub: "עיצוב משחק, קלפים ואריזה", thumb: "game.jpg",
    imgs: ["game.jpg"] },
  { f: "web", title: "סוכנות שיווק דיגיטלי", sub: "אתר של עמוד אחד", thumb: "agency.jpg",
    imgs: ["agency.jpg"] },
  { f: "brand", title: "TDFactor", sub: "לוגו, צבעים וכרטיס ביקור לחברת טכנולוגיה", thumb: "tdfactor.jpg",
    imgs: ["tdfactor.jpg"] },
];

const $ = (s, r = document) => r.querySelector(s);
const grid = $("#grid");
const dlg = $("#dlg");
let lastFocus = null;

WORK.forEach((w, i) => {
  const b = document.createElement("button");
  b.className = "card";
  b.type = "button";
  b.dataset.f = w.f;
  b.innerHTML = `<img src="img/work/${w.thumb}" alt="" loading="lazy" width="1200" height="900">
    <span class="meta"><b>${w.title}</b><span>${w.sub}</span></span>`;
  b.setAttribute("aria-label", `${w.title}: ${w.sub}. לפתיחת העבודה`);
  b.addEventListener("click", () => open(i, b));
  grid.append(b);
});

function open(i, from) {
  const w = WORK[i];
  lastFocus = from;
  $("#dlg-title").textContent = w.title;
  $("#dlg-sub").textContent = w.sub;
  const body = $("#dlg-body");
  body.innerHTML = w.imgs.map(src => `<img src="img/work/${src}" alt="${w.title}" loading="lazy">`).join("");
  if (w.link) body.insertAdjacentHTML("beforeend", `<a href="${w.link[1]}" target="_blank" rel="noopener">${w.link[0]}</a>`);
  dlg.showModal();
}
$(".close", dlg).addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => lastFocus && lastFocus.focus());

document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === c));
  grid.querySelectorAll(".card").forEach(card => {
    card.hidden = c.dataset.f !== "all" && card.dataset.f !== c.dataset.f;
  });
}));

const msg = encodeURIComponent("היי אילת, הגעתי מהאתר של Urban Donkey ואשמח לשמוע פרטים");
document.querySelectorAll("[data-wa]").forEach(a => { a.href = `https://wa.me/972524263616?text=${msg}`; a.target = "_blank"; a.rel = "noopener"; });

// sticker poster motion
{
  const root = document.documentElement;
  const still = () => root.classList.contains("a11y-still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVC = ["<b>מיתוג</b>", "לוגו", "<b>אתרים</b>", "דפי נחיתה", "<b>תפריטים</b>", "שלטים", "<b>תוויות</b>", "פוסטים לרשתות"];
  const line = [...SVC, ...SVC, ...SVC, ...SVC].map(x => `<span>${x}</span>`).join("<span>✶</span>");
  document.querySelectorAll(".rib-track").forEach(t => { t.innerHTML = line + "<span>✶</span>" + line; });

  const h1 = document.querySelector(".stamp");
  if (h1) {
    h1.querySelectorAll("span").forEach((s, i) => { s.setAttribute("aria-hidden", "true"); s.style.setProperty("--i", i); });
    requestAnimationFrame(() => h1.classList.add("go"));
  }

  const pops = document.querySelectorAll(".svc, .step, .fact");
  pops.forEach((el, i) => { el.classList.add("pop"); el.style.setProperty("--i", i % 4); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("go"); io.unobserve(e.target); }
  }), { threshold: .2 });
  pops.forEach(el => io.observe(el));

  const hero = document.querySelector(".poster");
  const stks = hero ? hero.querySelectorAll(".stk") : [];
  if (hero) {
    hero.addEventListener("pointermove", e => {
      if (still() || e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      stks.forEach((s, i) => { const d = (i + 1) * 9; s.style.setProperty("--mx", `${-x * d}px`); s.style.setProperty("--my", `${-y * d}px`); });
    });
    hero.addEventListener("pointerleave", () => stks.forEach(s => { s.style.removeProperty("--mx"); s.style.removeProperty("--my"); }));
  }
}

// the last word of the headline keeps retyping itself
{
  const el = document.getElementById("rest");
  const WORDS = ["לנוח.", "לשתות קפה בשקט.", "לישון עד עשר.", "לענות ללקוחות.", "לאכול שקשוקה.", "לשכב כמו חמור.", "לצאת לחופש."];
  const root = document.documentElement;
  const still = () => root.classList.contains("a11y-still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let i = 0;
  async function loop() {
    await wait(2600);
    while (el) {
      if (still() || document.hidden) { el.textContent = WORDS[0]; el.classList.remove("typing"); i = 0; await wait(1500); continue; }
      el.classList.add("typing");
      await wait(1400);
      let t = el.textContent;
      while (t.length) { t = t.slice(0, -1); el.textContent = t; await wait(45); }
      i = (i + 1) % WORDS.length;
      const next = WORDS[i];
      await wait(250);
      for (const ch of next) { t += ch; el.textContent = t; await wait(85); }
      el.classList.remove("typing");
      await wait(i === 0 ? 3000 : 1900);
    }
  }
  if (el) loop();
}
