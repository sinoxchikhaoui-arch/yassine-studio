// Étoile à 8 branches (khatam) + fond qui suit la souris
const NS = "http://www.w3.org/2000/svg";

// Dessine une étoile à 8 branches dans un <svg>. Renvoie les 8 branches.
function dessinerEtoile(svg, { R = 48, r = 30, classe = "branche" } = {}) {
  svg.setAttribute("viewBox", "-50 -50 100 100");
  const pt = (rad, deg) => {
    const a = (deg - 90) * Math.PI / 180;
    return `${(rad * Math.cos(a)).toFixed(2)},${(rad * Math.sin(a)).toFixed(2)}`;
  };
  const branches = [];
  for (let k = 0; k < 8; k++) {
    const p = document.createElementNS(NS, "polygon");
    p.setAttribute("points", `0,0 ${pt(r, k * 45 - 22.5)} ${pt(R, k * 45)} ${pt(r, k * 45 + 22.5)}`);
    p.setAttribute("class", classe);
    svg.appendChild(p);
    branches.push(p);
  }
  return branches;
}

// Le fond zellige et le halo suivent doucement la souris (ou l'inclinaison du téléphone)
(function () {
  const root = document.documentElement;
  const bouger = (x, y) => {
    root.style.setProperty("--px", `${(x - .5) * -36}px`);
    root.style.setProperty("--py", `${(y - .5) * -36}px`);
    root.style.setProperty("--hx", `${x * 100}%`);
    root.style.setProperty("--hy", `${y * 100}%`);
  };
  addEventListener("pointermove", e => bouger(e.clientX / innerWidth, e.clientY / innerHeight), { passive: true });
  addEventListener("deviceorientation", e => {
    if (e.gamma == null) return;
    bouger(.5 + Math.max(-30, Math.min(30, e.gamma)) / 60, .3 + Math.max(-30, Math.min(30, e.beta - 40)) / 60);
  }, { passive: true });
})();
