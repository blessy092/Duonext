// Builds web versions of the logo from the untouched original: `npm run brand`.
// Only the white background is removed; the artwork itself is not redrawn.
import sharp from "sharp";

const SRC = "public/brand/logo-original.jpeg";
const CREAM = "#F9F1ED";

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  // "Colour to alpha": over white this reproduces the original pixels exactly.
  let a = (255 - Math.min(data[i], data[i + 1], data[i + 2])) / 255;
  if (a < 0.05) a = 0; // JPEG noise in the background
  for (let c = 0; c < 3; c++) {
    data[i + c] = a ? Math.max(0, Math.round((data[i + c] - 255 * (1 - a)) / a)) : 255;
  }
  data[i + 3] = Math.round(a * 255);
}
const transparent = await sharp(data, { raw: info }).png().toBuffer();
const logo = await sharp(transparent).trim().png().toBuffer();
await sharp(logo).toFile("public/brand/logo.png");

const onCream = async (input, width, height, inner) =>
  sharp({ create: { width, height, channels: 4, background: CREAM } })
    .composite([{ input: await sharp(input).resize(inner, inner, { fit: "inside" }).toBuffer() }])
    .png();

await (await onCream(logo, 180, 180, 164)).toFile("src/app/apple-icon.png");
await (await onCream(logo, 1200, 630, 560)).toFile("src/app/opengraph-image.png");

// The full drawing is illegible at tab size, so the small icon is a crop: the left bouquet.
const { width, height } = await sharp(SRC).metadata();
const crop = await sharp(SRC)
  .extract({
    left: Math.round(width * 0.125),
    top: Math.round(height * 0.29),
    width: Math.round(width * 0.2),
    height: Math.round(width * 0.2),
  })
  .png()
  .toBuffer();
await sharp(crop).resize(96, 96).png().toFile("src/app/icon.png");

console.log("Brand assets written.");
