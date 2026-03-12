/**
 * Wedding Photo/Video Upload — Google Apps Script Backend
 *
 * Receives chunked file uploads from the wedding website,
 * reassembles them, and saves to a Google Drive folder.
 *
 * SETUP: Set FOLDER_ID below to your Google Drive folder ID.
 */

var FOLDER_ID = ""; // <-- Paste your Google Drive folder ID here

/**
 * Handle POST requests from the wedding website.
 * Accepts chunked uploads with the following JSON payload:
 *   - fileName     (string)  — original file name
 *   - chunkIndex   (number)  — 0-based chunk index
 *   - totalChunks  (number)  — total number of chunks for this file
 *   - data         (string)  — base64-encoded chunk data
 *   - guestName    (string)  — optional guest name
 *   - uploadId     (string)  — unique identifier for this upload session
 *   - mimeType     (string)  — optional MIME type of the file
 */
function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);

    var fileName    = payload.fileName    || "unnamed";
    var chunkIndex  = payload.chunkIndex  || 0;
    var totalChunks = payload.totalChunks || 1;
    var data        = payload.data        || "";
    var guestName   = payload.guestName   || "Anonymous";
    var uploadId    = payload.uploadId    || "unknown";
    var mimeType    = payload.mimeType    || getMimeType_(fileName);

    // Sanitise guest name for folder naming
    guestName = guestName.replace(/[^a-zA-Z0-9\s\-_&]/g, "").trim() || "Anonymous";

    // Get or create a temp folder for this upload's chunks
    var tempFolder = getOrCreateTempFolder_(uploadId);

    // Store this chunk as a blob in the temp folder
    var chunkBlob = Utilities.newBlob(data, "text/plain", uploadId + "_chunk_" + padIndex_(chunkIndex));
    tempFolder.createFile(chunkBlob);

    // Since chunks are sent sequentially by the browser, if this is the last
    // chunk index then all previous chunks are already stored in the temp folder.
    // (Counting files via getFiles() is unreliable due to Drive's eventual consistency.)
    if (Number(chunkIndex) === Number(totalChunks) - 1) {
      assembleAndSave_(tempFolder, totalChunks, uploadId, fileName, mimeType, guestName);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    Logger.log("doPost error: " + err.message);
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle OPTIONS requests for CORS preflight.
 */
function doOptions(e) {
  return ContentService
    .createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Reassemble chunks from the temp folder and save the final file.
 */
function assembleAndSave_(tempFolder, totalChunks, uploadId, fileName, mimeType, guestName) {
  // Collect all chunk files and sort by name (which includes padded index)
  var chunkFiles = tempFolder.getFiles();
  var chunks = [];
  while (chunkFiles.hasNext()) {
    var f = chunkFiles.next();
    chunks.push(f);
  }

  // Sort by file name to ensure correct order
  chunks.sort(function(a, b) {
    return a.getName().localeCompare(b.getName());
  });

  // Concatenate all base64 chunk data
  var base64Data = "";
  for (var i = 0; i < chunks.length; i++) {
    base64Data += chunks[i].getBlob().getDataAsString();
  }

  // Decode the full base64 string into a blob
  var fileBlob = Utilities.newBlob(Utilities.base64Decode(base64Data), mimeType, fileName);

  // Get or create the guest's subfolder inside the target folder
  var targetFolder = DriveApp.getFolderById(FOLDER_ID);
  var guestFolder = getOrCreateSubfolder_(targetFolder, guestName);

  // Save the file
  guestFolder.createFile(fileBlob);

  // Clean up: delete all chunk files and the temp folder
  for (var j = 0; j < chunks.length; j++) {
    chunks[j].setTrashed(true);
  }
  tempFolder.setTrashed(true);
}

/**
 * Get or create a temporary folder for storing chunks.
 * Temp folders live inside a "_temp_uploads" folder in the target Drive folder.
 */
function getOrCreateTempFolder_(uploadId) {
  var targetFolder = DriveApp.getFolderById(FOLDER_ID);
  var tempRoot = getOrCreateSubfolder_(targetFolder, "_temp_uploads");
  return getOrCreateSubfolder_(tempRoot, uploadId);
}

/**
 * Get or create a subfolder by name within a parent folder.
 */
function getOrCreateSubfolder_(parent, name) {
  var folders = parent.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return parent.createFolder(name);
}

/**
 * Pad a chunk index to 5 digits for correct lexicographic sorting.
 */
function padIndex_(index) {
  var s = String(index);
  while (s.length < 5) {
    s = "0" + s;
  }
  return s;
}

/**
 * Infer MIME type from file extension if not provided.
 */
function getMimeType_(fileName) {
  var ext = fileName.split(".").pop().toLowerCase();
  var mimeTypes = {
    "jpg":  "image/jpeg",
    "jpeg": "image/jpeg",
    "png":  "image/png",
    "gif":  "image/gif",
    "webp": "image/webp",
    "heic": "image/heic",
    "heif": "image/heif",
    "mp4":  "video/mp4",
    "mov":  "video/quicktime",
    "avi":  "video/x-msvideo",
    "mkv":  "video/x-matroska",
    "webm": "video/webm"
  };
  return mimeTypes[ext] || "application/octet-stream";
}
