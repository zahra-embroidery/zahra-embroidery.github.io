/* The red parcham of the logo, drawn as a shape so that it can sway from its staff. */
(() => {
  const box = document.getElementById("wave");
  if (!box) return;
  const [FLAG, TOE] = [[[483,69],[449,267],[417,439],[438,438],[456,441],[474,447],[491,456],[509,469],[527,485],[574,536],[601,563],[623,581],[641,593],[664,605],[681,612],[699,617],[685,601],[685,597],[669,570],[658,544],[647,511],[629,437],[598,277],[589,242],[577,207],[557,163],[536,128],[507,91],[485,69]],[[686,601],[705,623],[732,649],[747,626]]];
  // staff edge of the flag, top to bottom
  const A = [483, 68], B = [417, 440];
  const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const nx = (B[1] - A[1]) / len, ny = -(B[0] - A[0]) / len; // points away from the staff
  // add points between corners so long edges can bend
  const dense = p => p.flatMap(([x, y], i) => {
    const [u, v] = p[(i + 1) % p.length], n = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 14));
    return Array.from({ length: n }, (_, k) => [x + (u - x) * k / n, y + (v - y) * k / n]);
  });
  const move = (x, y, t) => {
    const d = Math.max(0, (x - A[0]) * nx + (y - A[1]) * ny), k = Math.min(1, d / 230);
    const s = Math.sin(d / 46 - t * 1.7 + y / 210), w = Math.sin(d / 95 - t * 1.05 + y / 160);
    return [x + k * k * (5 * s + 7 * w), y + k * (9 * s + 8 * w)];
  };
  const path = (p, t) => "M" + p.map(([x, y]) => move(x, y, t).map(n => n.toFixed(1)).join(" ")).join("L") + "Z";
  const flag = dense(FLAG), toe = dense(TOE);
  // soft folds that travel along the cloth
  const fold = (d0, t) => {
    const side = [[], []];
    for (let i = 0; i <= 24; i++) {
      const y = 20 + i * 27, x = A[0] + (y - A[1]) * (B[0] - A[0]) / (B[1] - A[1]);
      [0, 34].forEach((w, j) => side[j].push(move(x + d0 + w + i * 3, y, t)));
    }
    return "M" + [...side[0], ...side[1].reverse()].map(q => q.map(n => n.toFixed(1)).join(" ")).join("L") + "Z";
  };
  const [cut, red, f1, f2, f3, end] = ["w-cut", "w-red", "w-f1", "w-f2", "w-f3", "w-toe"].map(i => document.getElementById(i));
  const draw = t => {
    const d = path(flag, t);
    cut.setAttribute("d", d); red.setAttribute("d", d); end.setAttribute("d", path(toe, t));
    [f1, f2, f3].forEach((f, i) => f.setAttribute("d", fold(((t * 26 + i * 125) % 375) - 40, t)));
  };
  draw(1);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let on = false, last = 0;
  const tick = ms => {
    if (!on) return;
    if (ms - last > 30) { last = ms; draw(1 + ms / 1000); }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => {
    const was = on; on = e.isIntersecting;
    if (on && !was) requestAnimationFrame(tick);
  }).observe(box);
})();
