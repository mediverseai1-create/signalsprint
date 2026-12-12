// Generates the original motion-blur crowd imagery used across the site.
import sharp from "sharp";
let seed = 7;
const rnd = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b); };
const palettes = {
  crowd: { bg: ["#2a1a10", "#8a6238"], tones: ["#f1dcb4", "#c98d52", "#1b120d", "#6b3f24", "#e8c48d", "#22262b", "#a5532c"] },
  dusk:  { bg: ["#0d0a08", "#3b2616"], tones: ["#7a4a22", "#1a100a", "#b9793a", "#2b1d12", "#090706"] },
  platform: { bg: ["#1d3b3a", "#c99a63"], tones: ["#e9d8b8", "#12302f", "#c56f2d", "#f4e7cf", "#24201c"] },
  ember: { bg: ["#1a0b0a", "#5a1f16"], tones: ["#e2572b", "#2a0f0c", "#8d2f1d", "#c98a62", "#100605"] },
};
function svg(w, h, p, streaks) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bg[0]}"/><stop offset=".55" stop-color="${p.bg[1]}"/><stop offset="1" stop-color="${p.bg[0]}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>`;
  const c = () => p.tones[Math.floor(rnd(p.tones.length))];
  if (streaks) {
    for (let i = 0; i < 260; i++) s += `<rect x="${rnd(w, -200)}" y="${rnd(h)}" width="${rnd(500, 80)}" height="${rnd(18, 2)}" fill="${c()}" opacity="${rnd(.8, .2)}"/>`;
  } else {
    for (let i = 0; i < 34; i++) {
      const x = rnd(w + 100, -50), k = rnd(1.5, .7), top = rnd(h * .55, -20), body = c(), leg = c();
      s += `<g opacity="${rnd(1, .65)}"><ellipse cx="${x}" cy="${top + 50 * k}" rx="${30 * k}" ry="${38 * k}" fill="${c()}"/><rect x="${x - 55 * k}" y="${top + 90 * k}" width="${110 * k}" height="${200 * k}" rx="${44 * k}" fill="${body}"/><rect x="${x - 40 * k}" y="${top + 270 * k}" width="${32 * k}" height="${260 * k}" rx="14" fill="${leg}" transform="rotate(${rnd(14, -14)} ${x} ${top + 270 * k})"/><rect x="${x + 8 * k}" y="${top + 270 * k}" width="${32 * k}" height="${260 * k}" rx="14" fill="${leg}" transform="rotate(${rnd(14, -14)} ${x} ${top + 270 * k})"/></g>`;
    }
    for (let i = 0; i < 40; i++) s += `<rect x="${rnd(w)}" y="${rnd(h)}" width="${rnd(220, 40)}" height="${rnd(6, 1)}" fill="${c()}" opacity=".5"/>`;
  }
  return Buffer.from(s + "</svg>");
}
// Horizontal motion blur via repeated running averages, then film grain.
async function make(name, w, h, palette, streaks = false, radius = 16) {
  const { data, info } = await sharp(svg(w, h, palettes[palette], streaks)).removeAlpha().blur(3).raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels; let src = data;
  for (let pass = 0; pass < 3; pass++) {
    const out = Buffer.alloc(src.length);
    for (let y = 0; y < h; y++) for (let k = 0; k < ch; k++) {
      const at = (x) => src[(y * w + Math.max(0, Math.min(w - 1, x))) * ch + k];
      let sum = 0; for (let x = -radius; x <= radius; x++) sum += at(x);
      for (let x = 0; x < w; x++) { out[(y * w + x) * ch + k] = sum / (radius * 2 + 1); sum += at(x + radius + 1) - at(x - radius); }
    }
    src = out;
  }
  for (let i = 0; i < src.length; i += ch) { const n = rnd(14, -14); for (let k = 0; k < ch; k++) src[i + k] = Math.max(0, Math.min(255, src[i + k] + n)); }
  await sharp(src, { raw: { width: w, height: h, channels: ch } }).jpeg({ quality: 74 }).toFile(`public/art/${name}.jpg`);
}
await make("crowd", 1600, 800, "crowd");
await make("dusk", 1600, 800, "dusk", true, 30);
await make("platform", 1600, 800, "platform", true, 24);
await make("ember", 1200, 900, "ember", true, 30);
for (let i = 1; i <= 4; i++) await make("story" + i, 420, 420, ["crowd", "platform", "ember", "dusk"][i - 1], false, 7);
