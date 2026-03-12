# Neofytos & Tatiana — Wedding Website

A single-file wedding website built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no dependencies.

---

## Customising the Website

### Replacing the Date

Search for `[DATE]` in `index.html` and replace all occurrences with your wedding date. There are 3 places:

1. **Hero section** (line with `class="hero-date"`)
2. **Our Day section** (line with `class="our-day-value"`)
3. **Footer** (line with `class="label-caption footer-date"`)

Example format: `September 14, 2026`

### Adding Photos to the Gallery

Find the `photo-placeholder` elements in the "Our Story" section. Replace each placeholder `<div>` with an `<img>` tag:

```html
<!-- Before -->
<div class="photo-placeholder reveal" data-ratio="4/5" aria-label="Photo placeholder">
  <svg>...</svg>
  <span>Add your photo here</span>
</div>

<!-- After -->
<img
  src="photos/your-photo.jpg"
  alt="Description of the photo"
  class="reveal"
  loading="lazy"
  style="width:100%; aspect-ratio:4/5; object-fit:cover; border-radius:4px;"
>
```

Keep the `aspect-ratio` values as specified for the best layout:
- Slots 1 & 4: `4/5` (portrait)
- Slots 2 & 5: `3/2` (landscape)
- Slots 3 & 6: `1/1` (square)

Place your image files in a `photos/` folder next to `index.html`.

---

## Setting Up Photo Uploads (Google Apps Script)

This allows your wedding guests to upload photos directly to your Google Drive.

### Step 1 — Create a Google Drive Folder

1. Go to [Google Drive](https://drive.google.com)
2. Create a new folder called `Wedding Photos`
3. Copy the folder ID from the URL (the long string after `/folders/`)

### Step 2 — Create the Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click **New project**
3. Replace the contents of `Code.gs` with:

```javascript
function doPost(e) {
  var FOLDER_ID = 'YOUR_FOLDER_ID_HERE'; // paste your folder ID

  var data = JSON.parse(e.postData.contents);
  var folder = DriveApp.getFolderById(FOLDER_ID);

  var blob = Utilities.newBlob(
    Utilities.base64Decode(data.data),
    data.mimeType,
    data.fileName
  );

  var file = folder.createFile(blob);

  // Add guest name to file description if provided
  if (data.guestName) {
    file.setDescription('Uploaded by: ' + data.guestName);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Replace `YOUR_FOLDER_ID_HERE` with your actual Google Drive folder ID

### Step 3 — Deploy as Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon and select **Web app**
3. Set **Execute as** to `Me`
4. Set **Who has access** to `Anyone`
5. Click **Deploy**
6. Authorize the app when prompted
7. Copy the **Web app URL**

### Step 4 — Add the Endpoint to Your Website

Open `index.html` and find this line near the bottom:

```javascript
const UPLOAD_ENDPOINT = "";
```

Paste your Web app URL between the quotes:

```javascript
const UPLOAD_ENDPOINT = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```

Save the file and you are done. Guests can now upload photos directly to your Google Drive.

---

## Deploying to Netlify

### Step 1 — Create an Account

Go to [netlify.com](https://www.netlify.com) and sign up (free tier is fine).

### Step 2 — Deploy

Option A (drag and drop):
1. Go to your Netlify dashboard
2. Drag the `wedding_website` folder onto the deploy area
3. Done. Netlify gives you a live URL instantly.

Option B (Git-based):
1. Push your `wedding_website` folder to a GitHub/GitLab repository
2. In Netlify, click **Add new site** > **Import an existing project**
3. Connect your repository
4. Set build command to **(leave blank)** and publish directory to `.`
5. Click **Deploy site**

### Step 3 — Get Your URL

Netlify assigns a random subdomain like `brave-darwin-abc123.netlify.app`. You can change this to something nicer under **Site configuration** > **Change site name** (e.g. `neofytos-tatiana.netlify.app`).

---

## Connecting a Custom Domain (Namecheap)

### Step 1 — Add the Domain in Netlify

1. In your Netlify site dashboard, go to **Domain management** > **Add a domain**
2. Enter your domain (e.g. `neofytosandtatiana.com`)
3. Netlify will show you the DNS records you need

### Step 2 — Update DNS in Namecheap

1. Log in to [Namecheap](https://www.namecheap.com)
2. Go to **Domain List** > click **Manage** on your domain
3. Under the **DNS** tab, set **Nameservers** to **Custom DNS**
4. Enter Netlify's nameservers (shown in your Netlify dashboard, typically):
   - `dns1.p03.nsone.net`
   - `dns2.p03.nsone.net`
   - `dns3.p03.nsone.net`
   - `dns4.p03.nsone.net`
5. Click the green checkmark to save

Alternatively, if you prefer to keep Namecheap nameservers:
1. Keep nameservers as **Namecheap BasicDNS**
2. Go to **Advanced DNS**
3. Add an **ALIAS** record: Host `@`, Value `your-site.netlify.app`
4. Add a **CNAME** record: Host `www`, Value `your-site.netlify.app`

### Step 3 — Enable HTTPS

1. Back in Netlify, go to **Domain management** > **HTTPS**
2. Click **Verify DNS configuration**
3. Once verified, click **Provision certificate**
4. Netlify handles SSL automatically via Let's Encrypt

DNS propagation can take up to 24-48 hours, but usually completes within minutes.

---

## File Structure

```
wedding_website/
  index.html    ← the entire website (HTML + CSS + JS)
  README.md     ← this file
  photos/       ← add your photos here (create this folder)
```

## Browser Support

Tested for modern browsers: Chrome, Safari, Firefox, Edge (last 2 versions). Uses `100svh` for mobile viewport height, `backdrop-filter` for the navigation bar, and `aspect-ratio` for gallery layout.
