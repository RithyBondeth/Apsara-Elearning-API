// Helpers for ជំពូកទី១០ (ចំនួនកុំផ្លិច): this chapter follows the Grade 11 book
// (ចំនួនកុំផ្លិច is ជំពូក៧ there and is examined in the science BacII).
import { curve, graph, lessonFor, mc as baseMc, polar } from '../helpers.mjs';

export { curve, fillBlank, numeric, polar, trueFalse } from '../helpers.mjs';

export const lesson = lessonFor('គណិតវិទ្យា កម្រិតខ្ពស់ ថ្នាក់ទី១១');

/** Multiple choice written answer-first; the options are rotated to a fixed place. */
export const mc = (question, options, explanation, points) => {
  let h = 0;
  for (const ch of question) h = (h * 31 + ch.codePointAt(0)) % 9973;
  const k = h % options.length;
  return baseMc(question, [...options.slice(k), ...options.slice(0, k)], explanation, points);
};

/**
 * A graph of the complex plane with equal units on both axes, so circles and
 * angles look right (the web plot area is 576 × 346).
 */
export const plane = ({ y: [y0, y1], cx = 0, ...spec }) => {
  const half = ((y1 - y0) * 576) / 346 / 2;
  const px = (y1 - y0) / 346;
  return graph({
    xRange: [cx - half, cx + half],
    yRange: [y0, y1],
    ...spec,
    ...(spec.segments && { segments: spec.segments.flatMap((s) => clearLabel(s, px)) }),
  });
};

/**
 * The renderer prints a segment's label just above-right of its midpoint, which
 * lands on the line itself when the line rises. Move that label below the line
 * by carrying it on a zero-length (invisible) segment instead.
 */
const clearLabel = (s, px) => {
  const [dx, dy] = [s.to[0] - s.from[0], s.to[1] - s.from[1]];
  if (!s.label || dx * dy <= 0) return [s];
  const { label, ...line } = s;
  const at = [(s.from[0] + s.to[0]) / 2 + 6 * px, (s.from[1] + s.to[1]) / 2 - 16 * px].map((v) => +v.toFixed(3));
  return [line, { from: at, to: at, color: s.color, label }];
};

/** Vector from the origin (or `from`) to the image of a + bi. */
export const vec = (to, { from = [0, 0], color = 'violet', label } = {}) => ({
  from, to, color, arrow: true, ...(label && { label }),
});

/** Plain segment. */
export const seg = (from, to, { color = 'slate', dashed = true, label } = {}) => ({
  from, to, color, ...(dashed && { dashed }), ...(label && { label }),
});

/** Angle mark of radius r from angle a to b (radians) around `at`. */
export const arc = (r, a, b, { color = 'amber', at = [0, 0] } = {}) =>
  curve((s) => at[0] + r * Math.cos(s), (s) => at[1] + r * Math.sin(s), a, b, { n: 24, color, arrowAt: 0.99 });

/** Circle of centre `at` and radius r. */
export const circle = (r, { at = [0, 0], color = 'slate', dashed = false } = {}) =>
  curve((s) => at[0] + r * Math.cos(s), (s) => at[1] + r * Math.sin(s), 0, 2 * Math.PI, { n: 90, color, dashed });

/** Labelled point. */
export const pt = (x, y, label, color = 'rose') => ({ x, y, color, ...(label && { label }) });
