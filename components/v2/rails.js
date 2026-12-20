// Swipeable card rows on phones: each row becomes a snap scroller with
// Previous/Next buttons, a counter and arrow-key support. Desktop CSS
// hides the controls and keeps the grids.
const RAILS = ".pains,.doors,.cases,.offers,.pillars,.team,.articles,.stops";

export function bindRails(root = document) {
  root.querySelectorAll(RAILS).forEach((r) => {
    if (r.dataset.rail) return;
    r.dataset.rail = "1";
    r.classList.add("rail");
    r.setAttribute("tabindex", "0");
    const ctl = document.createElement("div");
    ctl.className = "rail-ctl";
    ctl.innerHTML =
      '<button type="button" class="rp" aria-label="Previous">‹</button><span class="rc" aria-live="polite"></span><button type="button" class="rn" aria-label="Next">›</button>';
    r.after(ctl);
    const items = () => [...r.children].filter((c) => !c.hidden);
    const idx = () => {
      const x = r.getBoundingClientRect().left;
      let best = 0, bd = Infinity;
      items().forEach((c, i) => {
        const d = Math.abs(c.getBoundingClientRect().left - x);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    };
    const show = () => {
      const n = items().length;
      ctl.querySelector(".rc").textContent = n ? `${idx() + 1} / ${n}` : "";
    };
    const go = (d) => {
      const it = items();
      const i = Math.max(0, Math.min(it.length - 1, idx() + d));
      if (it[i]) {
        const pad = parseFloat(getComputedStyle(r).paddingLeft || 0);
        r.scrollTo({ left: it[i].offsetLeft - r.offsetLeft - pad, behavior: "smooth" });
      }
    };
    ctl.querySelector(".rp").addEventListener("click", () => go(-1));
    ctl.querySelector(".rn").addEventListener("click", () => go(1));
    r.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
      if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
    });
    let t;
    r.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(show, 80); }, { passive: true });
    new MutationObserver(() => { r.scrollLeft = 0; show(); }).observe(r, {
      attributes: true, subtree: true, attributeFilter: ["hidden"],
    });
    show();
  });
}
