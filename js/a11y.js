{
  const KEY = "ud-a11y";
  const root = document.documentElement;
  const TOGGLES = [
    ["contrast", "ניגודיות גבוהה"],
    ["gray", "גווני אפור"],
    ["links", "הדגשת קישורים"],
    ["font", "גופן קריא"],
    ["spacing", "ריווח שורות"],
    ["cursor", "סמן גדול"],
    ["still", "עצירת אנימציות"],
  ];
  let state = { zoom: 0 };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}

  const btn = document.createElement("button");
  btn.className = "a11y-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "תפריט נגישות");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "a11y-panel");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2.2" fill="#0b0b0b"/><path d="M4 8.2l8 1.6 8-1.6.5 2-6 1.5v3.3l2.6 6.6-2 .8L12 16l-3.1 6.4-2-.8 2.6-6.6v-3.3l-6-1.5z" fill="#0b0b0b"/></svg>';

  const panel = document.createElement("div");
  panel.className = "a11y-panel";
  panel.id = "a11y-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "תפריט נגישות");
  panel.innerHTML = `
    <h2>נגישות <button type="button" class="a11y-close" aria-label="סגירת תפריט הנגישות">×</button></h2>
    <div class="a11y-grid">
      <button type="button" data-z="1">הגדלת טקסט</button>
      <button type="button" data-z="-1">הקטנת טקסט</button>
      ${TOGGLES.map(([k, label]) => `<button type="button" data-t="${k}" aria-pressed="false">${label}</button>`).join("")}
      <button type="button" class="reset">איפוס הגדרות</button>
    </div>
    <p class="a11y-zoom" aria-live="polite" style="margin:10px 0 0;font-size:14px"></p>
    <a class="a11y-link" href="accessibility.html">הצהרת הנגישות של האתר</a>`;

  document.body.append(btn, panel);

  function apply() {
    root.classList.remove("a11y-z1", "a11y-z2", "a11y-z3");
    if (state.zoom > 0) root.classList.add("a11y-z" + state.zoom);
    TOGGLES.forEach(([k]) => {
      root.classList.toggle("a11y-" + k, !!state[k]);
      const b = panel.querySelector(`[data-t="${k}"]`);
      if (b) b.setAttribute("aria-pressed", String(!!state[k]));
    });
    panel.querySelector(".a11y-zoom").textContent = state.zoom ? `גודל טקסט: הגדלה ${state.zoom} מתוך 3` : "";
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector("button").focus();
  }

  btn.addEventListener("click", () => setOpen(panel.hidden));
  panel.querySelector(".a11y-close").addEventListener("click", () => { setOpen(false); btn.focus(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
  panel.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.z) state.zoom = Math.max(0, Math.min(3, state.zoom + Number(b.dataset.z)));
    else if (b.dataset.t) state[b.dataset.t] = !state[b.dataset.t];
    else if (b.classList.contains("reset")) state = { zoom: 0 };
    else return;
    apply();
  });
  apply();
}
