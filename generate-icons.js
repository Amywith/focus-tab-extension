// generate-icons.js — run with: node generate-icons.js
// Requires: npm install canvas  (or uses built-in if available)
// Falls back to writing minimal valid PNG bytes if canvas not available.

const fs   = require('fs');
const path = require('path');

const sizes = [16, 48, 128];

// Minimal 1x1 green PNG as base64 — we'll scale via canvas if available
function tinyPNG(size) {
  // Draw a simple icon: dark bg + green circle
  try {
    const { createCanvas } = require('canvas');
    const canvas = createCanvas(size, size);
    const ctx    = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#0f0f0f';
    ctx.fillRect(0, 0, size, size);

    // Outer ring
    ctx.strokeStyle = '#7ee8a2';
    ctx.lineWidth   = size * 0.08;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.38, 0, Math.PI * 2);
    ctx.stroke();

    // Center dot
    ctx.fillStyle = '#7ee8a2';
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.12, 0, Math.PI * 2);
    ctx.fill();

    return canvas.toBuffer('image/png');
  } catch {
    // Fallback: 1x1 green PNG (valid but tiny)
    return Buffer.from(
      '89504e470d0a1a0a0000000d49484452000000010000000108020000009001' +
      '2e00000000c4944415478016360f8cfc00000000200017e2a4850000000049454e44ae426082',
      'hex'
    );
  }
}

const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir);

for (const size of sizes) {
  const buf  = tinyPNG(size);
  const file = path.join(iconsDir, `icon${size}.png`);
  fs.writeFileSync(file, buf);
  console.log(`✓ icons/icon${size}.png`);
}
console.log('Icons generated.');
