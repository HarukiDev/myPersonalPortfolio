import { gsap } from "./gsap";

type Dot = { x: number; y: number; sx: number; sy: number; tx: number; ty: number; z: number; stays: boolean; ox: number; oy: number };

const STAY_RATIO = 0.07; // share of particles that follow into the next section

function makeDot(x: number, y: number, W: number, H: number): Dot {
  // The few that stay settle near the left and right edges, away from the name and ID card.
  const edge = Math.random() * 0.18 * W;
  return { x, y, sx: (Math.random() - 0.5) * W * 0.6, sy: (Math.random() - 0.5) * H * 0.4, tx: Math.random() < 0.5 ? edge : W - edge, ty: Math.random() * H, z: Math.random(), stays: Math.random() < STAY_RATIO, ox: 0, oy: 0 };
}

/** Turns the hero logo into particles on a canvas. */
export function createLogoDust(cv: HTMLCanvasElement, mark: HTMLElement, logo: HTMLImageElement) {
  const g = cv.getContext("2d");
  let dots: Dot[] = [], W = 0, H = 0;

  const build = () => {
    const w = mark.offsetWidth, h = mark.offsetHeight;
    if (!g || !logo.width || !w || !h) return;
    W = cv.clientWidth; H = cv.clientHeight;
    const d = Math.min(devicePixelRatio, 2);
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const t = document.createElement("canvas");
    t.width = w; t.height = h;
    const c = t.getContext("2d", { willReadFrequently: true });
    if (!c) return;
    c.drawImage(logo, 0, 0, w, h);
    const data = c.getImageData(0, 0, w, h).data;
    const step = Math.max(3, Math.sqrt((w * h) / 4500));
    const left = mark.offsetLeft - w / 2, top = mark.offsetTop;
    dots = [];
    for (let j = 0; j < h; j += step) for (let i = 0; i < w; i += step) {
      if (data[(Math.floor(j) * w + Math.floor(i)) * 4 + 3] >= 128) dots.push(makeDot(left + i, top + j, W, H));
    }
  };

  /** p: hero scroll progress, q: name section progress, px/py: pointer. */
  const draw = (p: number, q: number, px: number, py: number, time: number) => {
    if (!g) return;
    g.clearRect(0, 0, W, H);
    const alpha = Math.min(1, p * 8) * (1 - gsap.utils.clamp(0, 1, (q - 0.82) / 0.18));
    if (alpha <= 0) return;
    const e = p * p * (3 - 2 * p), mx = px / W - 0.5, my = py / H - 0.5;
    const fading = 1 - gsap.utils.clamp(0, 1, (p - 0.1) / 0.45);
    g.fillStyle = "#feaf60";
    for (const a of dots) {
      if (!a.stays && fading <= 0) continue;
      g.globalAlpha = alpha * (a.stays ? 1 - 0.5 * e : fading);
      // Most dots leave upward with the hero; only the staying ones travel to the edges.
      const x = a.x + (a.stays ? (a.tx - a.x) * e : a.sx * e) + Math.sin(time + a.z * 9) * 14 * e + mx * a.z * 60 * e;
      const y = a.y + (a.stays ? (a.ty - a.y) * e : a.sy * e - p * H * 0.6) + Math.cos(time + a.z * 7) * 14 * e + my * a.z * 60 * e;
      const dx = x - px, dy = y - py, dist = Math.hypot(dx, dy) || 1;
      const push = dist < 110 ? (110 - dist) * 0.6 : 0;
      a.ox += ((dx / dist) * push - a.ox) * 0.12; a.oy += ((dy / dist) * push - a.oy) * 0.12;
      g.beginPath(); g.arc(x + a.ox, y + a.oy, a.stays ? 1.5 : 0.8 + a.z * 1.3, 0, 7); g.fill();
    }
  };

  return { build, draw };
}
