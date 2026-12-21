import sharp from "sharp";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";

const SRC = "art-originals";
const OUT = "public/images/art";
const HIDDEN = [51, 52]; // gallery la kaatta vendaam
const WIDTHS = [400, 800];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC))
  .map((file) => ({ file, id: Number(file.match(/^art (\d+)\.(jpe?g|png|webp)$/i)?.[1]) }))
  .filter(({ id }) => id && !HIDDEN.includes(id))
  .sort((a, b) => a.id - b.id);

const manifest = [];
for (const { file, id } of files) {
  let size;
  for (const w of WIDTHS) {
    size = await sharp(`${SRC}/${file}`)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(`${OUT}/${id}-${w}.webp`);
  }
  manifest.push({ id, width: size.width, height: size.height });
}
await writeFile("src/data/arts.json", JSON.stringify(manifest) + "\n");
console.log(`${manifest.length} images optimized`);

for (const [name, width] of [["profile", 1000], ["logo", 520]]) {
  await sharp(`${SRC}/${name}.png`)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(`public/images/${name}.webp`);
}