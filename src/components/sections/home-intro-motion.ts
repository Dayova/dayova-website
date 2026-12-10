import { brandPetal, brandWordmarkLetters } from "@/components/brand-geometry";

export const introTiming = {
  flightStart: 3550, flightStagger: 110, flightDuration: 1000,
  lastArrival: 5100, duration: 5500,
} as const;

const NS = "http://www.w3.org/2000/svg";
const TAU = Math.PI * 2;
const SAMPLES = 120;
export const clamp = (value: number) => Math.max(0, Math.min(1, value));
export const mix = (a: number, b: number, progress: number) => a + (b - a) * progress;
const smooth = (n: number) => n * n * n * (n * (n * 6 - 15) + 10);
export const phase = (t: number, start: number, duration: number) => smooth(clamp((t - start) / duration));
export const flowerRotation = (t: number) => (phase(t, 1150, 2200) - 1) * TAU / 3;
const firstRemovalAngle = Math.PI - flowerRotation(1950);

export type FlowerElements = {
  circles: SVGCircleElement[]; petals: SVGPathElement[];
  contours: SVGPathElement[]; circleGroup: SVGGElement;
};

// Match the approved standalone animation, stopping at the stationary mark.
export function paintFlower(elements: FlowerElements, t: number) {
  const size = mix(.08, 1.2, phase(t, 100, 800));
  const bloom = phase(t, 300, 650);
  const turn = flowerRotation(t);
  elements.circleGroup.setAttribute("transform", `rotate(${turn * 180 / Math.PI}) scale(${size})`);
  elements.circles.forEach((circle, index) => {
    const angle = firstRemovalAngle + index * TAU / 9;
    circle.setAttribute("cx", String(Math.sin(angle) * 86 * bloom));
    circle.setAttribute("cy", String(-Math.cos(angle) * 86 * bloom));
    circle.setAttribute("opacity", String(1 - phase(t, 1950 + index * 135, 260)));
  });
  elements.petals.forEach((petal, index) => {
    const baseAngle = index * TAU / 6;
    const sector = ((baseAngle - firstRemovalAngle + TAU) % TAU) / TAU;
    const reveal = 1950 + sector * 9 * 135;
    const angle = baseAngle + turn;
    const transform = `translate(${Math.sin(angle) * 63 * size} ${-Math.cos(angle) * 63 * size}) rotate(${angle * 180 / Math.PI}) scale(${size}) translate(-128 -65)`;
    petal.setAttribute("transform", transform);
    petal.setAttribute("opacity", String(phase(t, reveal + 40, 300)));
    const contour = elements.contours[index]!;
    contour.setAttribute("transform", transform);
    contour.setAttribute("stroke-dashoffset", String(1 - phase(t, reveal - 100, 260)));
    contour.setAttribute("opacity", String(phase(t, reveal - 100, 120) * (1 - phase(t, reveal + 200, 250))));
  });
}

type Point = { x: number; y: number };

function sample(d: string, origin: Point = { x: 0, y: 0 }): Point[] {
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", d);
  const length = path.getTotalLength();
  const points = Array.from({ length: SAMPLES }, (_, index) => {
    const p = path.getPointAtLength(length * index / SAMPLES);
    return { x: p.x - origin.x, y: p.y - origin.y };
  });
  const area = points.reduce((sum, p, index) => {
    const next = points[(index + 1) % SAMPLES]!;
    return sum + p.x * next.y - next.x * p.y;
  }, 0);
  if (area < 0) points.reverse();
  return points;
}

function align(source: Point[], target: Point[]): Point[] {
  let best = 0;
  let minimum = Infinity;
  for (let offset = 0; offset < SAMPLES; offset++) {
    let distance = 0;
    source.forEach((p, index) => {
      const q = target[(index + offset) % SAMPLES]!;
      distance += (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
    });
    if (distance < minimum) { best = offset; minimum = distance; }
  }
  return target.map((_, index) => target[(index + best) % SAMPLES]!);
}

function morphPath(source: Point[], target: Point[], progress: number): string {
  return source.map((point, index) => {
    const q = target[index]!;
    return `${index ? "L" : "M"}${mix(point.x, q.x, progress).toFixed(2)} ${mix(point.y, q.y, progress).toFixed(2)}`;
  }).join("") + "Z";
}

export function prepareHeaderLetters(paths: SVGPathElement[]) {
  const leaf = sample(brandPetal, { x: 128, y: 65 });
  return paths.map((path, index) => {
    const contours = brandWordmarkLetters[index]!;
    const bounds = path.getBBox();
    const center = { x: bounds.x + bounds.width / 2, y: 120.628 };
    const target = align(leaf, sample(contours[0], center));
    const holeD: string | undefined = contours[1];
    const hole = holeD ? sample(holeD, center) : undefined;
    const collapsed = hole?.map(() => ({
      x: hole.reduce((sum, p) => sum + p.x, 0) / SAMPLES,
      y: hole.reduce((sum, p) => sum + p.y, 0) / SAMPLES,
    }));
    return { path, original: contours.join(""), center, leaf, target, hole, collapsed, index };
  });
}

export type HeaderLetters = ReturnType<typeof prepareHeaderLetters>;

export function restoreHeaderLetters(letters: HeaderLetters) {
  letters.forEach(({ path, original }) => {
    path.setAttribute("d", original);
    path.removeAttribute("transform");
    path.removeAttribute("fill");
    path.removeAttribute("opacity");
  });
}

// Project the final header glyphs into the opening flower's SVG coordinates.
// The actual header letters remain hidden until their flying petals arrive.
export function projectHeaderLetters(
  letters: HeaderLetters,
  matrix: DOMMatrix,
  scene: { center: Point; scale: number },
) {
  const delta = (p: Point): Point => ({
    x: (matrix.a * p.x + matrix.c * p.y) / scene.scale,
    y: (matrix.b * p.x + matrix.d * p.y) / scene.scale,
  });
  return letters.map(track => {
    const screen = new DOMPoint(track.center.x - 300, track.center.y).matrixTransform(matrix);
    return {
      ...track,
      destination: { x: (screen.x - scene.center.x) / scene.scale, y: (screen.y - scene.center.y) / scene.scale },
      flightLeaf: track.leaf.map(p => ({ x: p.x * 1.2, y: p.y * 1.2 })),
      flightTarget: track.target.map(delta),
      flightHole: track.hole?.map(delta),
      flightCollapsed: track.collapsed?.map(delta),
    };
  });
}

export type ProjectedLetters = ReturnType<typeof projectHeaderLetters>;

// The six original petals depart directly from the large central logo.
// Each becomes its own header letter near the end of the curved flight.
export function paintPetalFlights(
  flower: FlowerElements,
  letters: ProjectedLetters,
  t: number,
  ink: readonly number[],
) {
  letters.forEach(track => {
    const start = introTiming.flightStart + track.index * introTiming.flightStagger;
    const u = phase(t, start, introTiming.flightDuration);
    const petal = flower.petals[track.index]!;
    if (u === 1) {
      petal.setAttribute("opacity", "0");
      track.path.setAttribute("d", track.original);
      track.path.removeAttribute("transform");
      track.path.removeAttribute("fill");
      track.path.removeAttribute("opacity");
      return;
    }
    track.path.setAttribute("opacity", "0");
    const morph = phase(t, start + 650, 350);
    const angle = track.index * TAU / 6;
    const from = { x: Math.sin(angle) * 75.6, y: -Math.cos(angle) * 75.6 };
    const to = track.destination;
    const v = 1 - u;
    const x = v ** 3 * from.x + 3 * v * v * u * (from.x + Math.cos(angle) * 24)
      + 3 * v * u * u * (to.x + 65) + u ** 3 * to.x;
    const y = v ** 3 * from.y + 3 * v * v * u * (from.y - 115)
      + 3 * v * u * u * (to.y + 65) + u ** 3 * to.y;
    let d = morphPath(track.flightLeaf, track.flightTarget, morph);
    if (track.flightHole && track.flightCollapsed && morph > 0) {
      d += morphPath(track.flightCollapsed, track.flightHole, phase(morph, .15, .85));
    }
    const rotation = Math.atan2(Math.sin(angle), Math.cos(angle)) * 180 / Math.PI * (1 - u);
    petal.setAttribute("d", d);
    petal.setAttribute("transform", `translate(${x} ${y}) rotate(${rotation})`);
    petal.setAttribute("opacity", "1");
    const color = [0, 186, 255].map((channel, index) => Math.round(mix(channel, ink[index] ?? 26, morph)));
    petal.setAttribute("fill", `rgb(${color.join(" ")})`);
  });
}
