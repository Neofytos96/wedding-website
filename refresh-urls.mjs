import fs from 'fs';

const BUCKET  = 'weddingphotos-90d4c.firebasestorage.app';
const API_KEY = 'AIzaSyDPi78MsOLVpFEshRhIc29EupBmZ12bw3U';

async function fetchJSON(url) {
  const res = await fetch(url);
  return res.json();
}

function stripExt(name) {
  // Strip all extensions to get base name e.g. "IMG_3367.JPG.jpg" -> "IMG_3367"
  return name.replace(/(\.[a-zA-Z0-9]+)+$/, '');
}

async function main() {
  // 1. List all files in gallery/
  const listUrl = `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o?prefix=gallery%2F&key=${API_KEY}`;
  const list = await fetchJSON(listUrl);
  const items = list.items || [];
  console.log(`Found ${items.length} files in Firebase Storage\n`);

  // 2. Fetch token for each file
  const baseToUrl = {};
  for (const item of items) {
    const encodedName = encodeURIComponent(item.name);
    const metaUrl = `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodedName}?key=${API_KEY}`;
    const meta = await fetchJSON(metaUrl);
    if (!meta.downloadTokens) {
      console.warn(`No token for ${item.name}`);
      continue;
    }
    const filename = item.name.replace('gallery/', '');
    const base = stripExt(filename);
    const downloadUrl = `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodedName}?alt=media&token=${meta.downloadTokens}`;
    baseToUrl[base] = { filename, url: downloadUrl };
  }

  // 3. Update index.html — replace old Firebase gallery URLs with new ones
  let html = fs.readFileSync('./index.html', 'utf8');
  let replaced = 0;

  // Match any Firebase URL referencing gallery/
  const regex = /https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/[^"')]+gallery%2F([^?]+)\?alt=media&token=[^"')]+/g;

  html = html.replace(regex, (oldUrl, encodedFilename) => {
    const originalFilename = decodeURIComponent(encodedFilename);
    const base = stripExt(originalFilename);
    if (baseToUrl[base]) {
      replaced++;
      return baseToUrl[base].url;
    }
    console.warn(`  No match found for: ${originalFilename}`);
    return oldUrl;
  });

  fs.writeFileSync('./index.html', html);
  console.log(`Updated ${replaced} URLs in index.html`);

  // 4. Save new gallery-urls.json
  const urlMap = {};
  for (const [base, { filename, url }] of Object.entries(baseToUrl)) {
    urlMap[filename] = url;
  }
  fs.writeFileSync('./gallery-urls.json', JSON.stringify(urlMap, null, 2));
  console.log('Saved updated gallery-urls.json');
}

main().catch(console.error);
