// Contrast maths shared by the contrast check and the docs builder: WCAG ratios, OKLab
// lightness, compositing a translucent fill over a surface, and resolving a token to a colour.

export const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export const luminance = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
export const oklabL = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return (0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s) * 100;
};
export const over = ({ rgb, alpha }, under) => rgb.map((c, i) => c * alpha + under[i] * (1 - alpha));

/** Resolves a token to { rgb, alpha }: a hex, a var() alias, or color-mix(in srgb, X N%, transparent). */
export function resolver(base, overrides) {
  const vars = { ...base, ...overrides };
  const resolve = (name, depth = 0) => {
    if (depth > 12) throw new Error(`--${name}: alias chain too deep`);
    const value = vars[`--${name}`];
    if (value === undefined) throw new Error(`--${name} is not defined`);
    const alias = /^var\(--([\w-]+)\)$/.exec(value);
    if (alias) return resolve(alias[1], depth + 1);
    const mix = /^color-mix\(in srgb, var\(--([\w-]+)\) ([\d.]+)%, transparent\)$/.exec(value);
    if (mix) {
      const inner = resolve(mix[1], depth + 1);
      return { rgb: inner.rgb, alpha: inner.alpha * (parseFloat(mix[2]) / 100) };
    }
    if (/^#[0-9a-f]{6}$/i.test(value)) return { rgb: hexToRgb(value), alpha: 1 };
    throw new Error(`--${name} does not resolve to a color (got "${value}")`);
  };
  return resolve;
}
