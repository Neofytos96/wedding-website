import sharp from 'sharp';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const INPUT_DIR = './photos';
const OUTPUT_DIR = './photos-compressed';
const MAX_WIDTH = 1500;
const QUALITY = 82;

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const files = fs.readdirSync(INPUT_DIR).filter(f => !f.startsWith('.'));

let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
  const inputPath = path.join(INPUT_DIR, file);
  const ext = path.extname(file).toLowerCase();
  const baseName = path.basename(file, ext);
  const outputPath = path.join(OUTPUT_DIR, `${baseName}.jpg`);

  const sizeBefore = fs.statSync(inputPath).size;
  totalBefore += sizeBefore;

  try {
    if (ext === '.heic') {
      // Convert HEIC to JPEG via macOS sips, then compress with sharp
      const tempPath = path.join(OUTPUT_DIR, `${baseName}_temp.jpg`);
      execSync(`sips -s format jpeg "${inputPath}" --out "${tempPath}" -Z ${MAX_WIDTH}`, { stdio: 'pipe' });
      await sharp(tempPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: QUALITY, mozjpeg: true })
        .toFile(outputPath);
      fs.unlinkSync(tempPath);
    } else {
      await sharp(inputPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: QUALITY, mozjpeg: true })
        .toFile(outputPath);
    }

    const sizeAfter = fs.statSync(outputPath).size;
    totalAfter += sizeAfter;

    const reduction = (((sizeBefore - sizeAfter) / sizeBefore) * 100).toFixed(0);
    console.log(`✓ ${file} — ${(sizeBefore / 1024 / 1024).toFixed(1)} MB → ${(sizeAfter / 1024 / 1024).toFixed(1)} MB (${reduction}% smaller)`);
  } catch (err) {
    console.error(`✗ ${file} — failed: ${err.message}`);
  }
}

console.log('');
console.log(`Total: ${(totalBefore / 1024 / 1024).toFixed(1)} MB → ${(totalAfter / 1024 / 1024).toFixed(1)} MB`);
console.log(`Saved: ${((totalBefore - totalAfter) / 1024 / 1024).toFixed(1)} MB (${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(0)}% reduction)`);
console.log(`\nCompressed photos saved to: ${OUTPUT_DIR}/`);
