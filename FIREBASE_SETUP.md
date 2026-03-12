# Firebase Storage Setup Guide

This guide walks you through connecting the wedding website's photo/video upload feature to Firebase Storage.

## How It Works

1. Guests select photos/videos on the website
2. The browser uploads each file directly to Firebase Storage using a resumable upload
3. Files are stored at `uploads/{guestName}/{timestamp}_{fileName}`
4. Real-time progress is shown as each file uploads
5. After the wedding, download all files from the Firebase Console

## Step-by-Step Setup

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **Add project**
3. Name it (e.g. "Wedding Photos")
4. Disable Google Analytics (not needed) and click **Create project**
5. Wait for the project to be created, then click **Continue**

### 2. Register a Web App

1. In the project dashboard, click the web icon **</>** to add a web app
2. Enter a nickname (e.g. "Wedding Website")
3. Do **not** tick "Also set up Firebase Hosting" (you are hosting the HTML file yourself)
4. Click **Register app**
5. You will see a `firebaseConfig` object. Copy these five values:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `appId`
6. Click **Continue to console**

### 3. Update index.html with Your Config

Open `index.html` in a text editor and find these lines near the top of the first `<script>` block:

```js
const FIREBASE_API_KEY        = "";
const FIREBASE_AUTH_DOMAIN    = "";
const FIREBASE_PROJECT_ID    = "";
const FIREBASE_STORAGE_BUCKET = "";
const FIREBASE_APP_ID        = "";
```

Fill in each value from the `firebaseConfig` object you copied. For example:

```js
const FIREBASE_API_KEY        = "AIzaSyB1234567890abcdefg";
const FIREBASE_AUTH_DOMAIN    = "wedding-photos-abc12.firebaseapp.com";
const FIREBASE_PROJECT_ID    = "wedding-photos-abc12";
const FIREBASE_STORAGE_BUCKET = "wedding-photos-abc12.firebasestorage.app";
const FIREBASE_APP_ID        = "1:123456789:web:abcdef123456";
```

Save the file.

### 4. Set Up Firebase Storage

1. In the Firebase Console left sidebar, go to **Build** > **Storage**
2. Click **Get started**
3. Choose **Start in production mode** and click **Next**
4. Select a region closest to Cyprus (e.g. **europe-west1**) and click **Done**

### 5. Set Security Rules

1. In the Storage section, click the **Rules** tab
2. Replace the default rules with the following:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /uploads/{allPaths=**} {
      allow write: if request.resource.size < 500 * 1024 * 1024
                   && (request.resource.contentType.matches('image/.*')
                       || request.resource.contentType.matches('video/.*'));
      allow read: if false;
    }
  }
}
```

3. Click **Publish**

These rules allow:
- Uploads only (no reading/listing by guests)
- Only image and video file types
- Maximum file size of 500MB per file

### 6. Test the Upload

1. Open the website in a browser
2. Scroll to the "Share Your Photos" section
3. Select a small image file
4. Optionally enter a name
5. Click "Send to Neofytos & Tatiana"
6. Watch the progress bar fill with real upload progress
7. Check the Firebase Console > **Storage** > **Files** > `uploads` folder -- the file should appear inside a subfolder named after the guest (or "Anonymous")

### 7. After the Wedding: Download All Files

1. Go to the Firebase Console > **Storage** > **Files**
2. Navigate into the `uploads` folder
3. Select files or folders and download them
4. Alternatively, use the [gsutil](https://cloud.google.com/storage/docs/gsutil) command-line tool for bulk download:
   ```bash
   gsutil -m cp -r gs://YOUR_BUCKET_NAME/uploads ./wedding-photos
   ```

## Simulation Mode

If the Firebase config values are left empty (all five constants are empty strings), the upload button will simulate a fake upload with a progress bar and show the success message. This is useful for testing the website layout before connecting Firebase.

## Troubleshooting

### Files are not appearing in Storage

- Make sure all five config values are filled in correctly (no extra spaces)
- Check the browser console (F12) for error messages
- Verify that Storage rules have been published
- Ensure the storage bucket region is set up

### Upload fails with a permission error

- Check that the Security Rules are published and match the rules above
- Make sure the file being uploaded is an image or video (other file types are rejected by the rules)
- Ensure the file is under 500MB

### CORS errors in the browser console

- Firebase Storage handles CORS automatically for uploads -- no additional configuration is needed
- If you see CORS errors, double-check that the `storageBucket` value matches exactly what is shown in the Firebase Console

## Storage Costs

Firebase Storage offers a free tier (Spark plan):
- 5GB of storage
- 1GB/day of downloads
- 50,000 upload operations/day

This is more than sufficient for a wedding. If you expect a very large number of guests uploading high-resolution video, consider upgrading to the Blaze (pay-as-you-go) plan. See [Firebase pricing](https://firebase.google.com/pricing) for details.
