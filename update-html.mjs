// Replaces all local photos/ references in index.html with Firebase Storage URLs.
// Run AFTER upload-gallery.mjs has produced gallery-urls.json.

import fs from 'fs';

const HTML_FILE  = './index.html';
const URLS_FILE  = './gallery-urls.json';

const urlMap = JSON.parse(fs.readFileSync(URLS_FILE, 'utf8'));
let html = fs.readFileSync(HTML_FILE, 'utf8');

let replaced = 0;
for (const [filename, url] of Object.entries(urlMap)) {
  const localRef = `photos/${filename}`;
  const count = (html.match(new RegExp(localRef.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  if (count > 0) {
    html = html.replaceAll(localRef, url);
    replaced += count;
    console.log(`Replaced ${count}x  ${filename}`);
  }
}

fs.writeFileSync(HTML_FILE, html);
console.log(`\nDone. ${replaced} references updated in index.html.`);
console.log('You can now delete the photos/ directory and remove it from git.');
