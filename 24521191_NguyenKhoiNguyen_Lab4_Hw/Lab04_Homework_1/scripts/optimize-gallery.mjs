import sharp from "sharp";
import { stat } from "node:fs/promises";
import path from "node:path";

const galleryDir = path.resolve("public/gallery");

for (let i = 1; i <= 6; i++) {
  const id = `p${String(i).padStart(2, "0")}`;

  // Preserve full-resolution originals for the lightbox.
  const input = path.join(galleryDir, `${id}-full.webp`);
  const output = path.join(galleryDir, `${id}.webp`);

  const original = await stat(output);

  await sharp(input)
    .resize({
      width: 480,
      height: 360,
      fit: "cover",
      withoutEnlargement: true,
    })
    .webp({
      quality: 58,
      effort: 6,
    })
    .toFile(output);

  const optimized = await stat(output);

  console.log(
    `${id}: ${(original.size / 1024).toFixed(1)} KB` +
    ` -> ${(optimized.size / 1024).toFixed(1)} KB`
  );
}
