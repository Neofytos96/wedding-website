// Uploads photos/ to Firebase Storage gallery/ folder and prints URL mapping.
// Run: node upload-gallery.mjs

import fs from 'fs';
import path from 'path';
import { readdir } from 'fs/promises';
import { execSync } from 'child_process';

const BUCKET     = 'weddingphotos-90d4c.firebasestorage.app';
const API_KEY    = 'AIzaSyDPi78MsOLVpFEshRhIc29EupBmZ12bw3U';
const PHOTOS_DIR = './photos-compressed';
const OUTPUT_FILE = './gallery-urls.json';

const MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg',
  png: 'image/png', webp: 'image/webp', gif: 'image/gif',
  heic: 'image/heic',
};

function mimeFor(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  return MIME[ext] || 'application/octet-stream';
}

function upload(localPath, storagePath) {
  const contentType = mimeFor(localPath);
  const encodedPath = encodeURIComponent(storagePath);
  const url = `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o?uploadType=media&name=${encodedPath}&key=${API_KEY}`;

  const result = execSync(
    `curl -s -X POST "${url}" -H "Content-Type: ${contentType}" --data-binary @"${localPath}"`,
    { maxBuffer: 50 * 1024 * 1024 }
  );

  const data = JSON.parse(result.toString());
  if (!data.downloadTokens) {
    throw new Error(JSON.stringify(data));
  }
  return `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodedPath}?alt=media&token=${data.downloadTokens}`;
}

async function main() {
  const files = (await readdir(PHOTOS_DIR))
    .filter(f => /\.(jpg|jpeg|png|webp|gif|heic)$/i.test(f));
  console.log(`Found ${files.length} photos to upload.\n`);

  const urlMap = {};

  for (const file of files) {
    const localPath = path.join(PHOTOS_DIR, file);
    const storagePath = `gallery/${file}`;
    process.stdout.write(`Uploading ${file}... `);
    try {
      const url = upload(localPath, storagePath);
      urlMap[file] = url;
      console.log('done');
    } catch (err) {
      console.log(`FAILED: ${err.message}`);
    }
  }

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(urlMap, null, 2));
  console.log(`\nSaved URL mapping to ${OUTPUT_FILE}`);
  console.log('Next: run "node update-html.mjs" to update index.html with these URLs.');
}

main();
