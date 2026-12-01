import sharp from "sharp";
await sharp("public/images/elijah-portrait.png")
  .resize({ width: 900 })
  .webp({ quality: 86 })
  .toFile("public/images/elijah-portrait.webp");
const svg = Buffer.from(
  `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#101d36"/><text x="65" y="105" fill="#c6a15b" font-family="Georgia" font-size="35">elijah adio.</text><text x="65" y="245" fill="#f4f1e9" font-family="Arial" font-size="52">Intelligent digital</text><text x="65" y="310" fill="#f4f1e9" font-family="Arial" font-size="52">experiences.</text><text x="65" y="395" fill="#c6a15b" font-family="Georgia" font-style="italic" font-size="48">Built with purpose.</text><text x="65" y="520" fill="#aab5c7" font-family="Arial" font-size="20">AI Solutions · Full-Stack · Automation</text></svg>`,
);
const portrait = await sharp("public/images/elijah-portrait.png")
  .resize(400, 540, { fit: "cover", position: "north" })
  .toBuffer();
await sharp(svg)
  .composite([{ input: portrait, left: 760, top: 45 }])
  .jpeg({ quality: 88 })
  .toFile("public/images/social-card.jpg");
console.log("Optimized portrait and social sharing image ready.");
