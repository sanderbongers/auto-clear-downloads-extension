const sharp = require("sharp");
const path = require("path");

const iconsDir = path.join(__dirname, "..", "icons");
const sizes = [
  { source: 64, output: 48 },
  { source: 128, output: 96 },
];

(async () => {
  for (const { source, output: size } of sizes) {
    const output = path.join(iconsDir, `icon-${size}.png`);

    await sharp(path.join(iconsDir, `icon-${source}.png`))
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(output);

    console.log(`Rendered ${path.relative(process.cwd(), output)}`);
  }
})();
