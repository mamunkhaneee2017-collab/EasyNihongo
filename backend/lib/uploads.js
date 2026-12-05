const crypto = require("crypto");

/* ==========================================
   SHARED UPLOAD HELPERS
   Every upload route stores files under a
   random name whose extension comes from the
   MIME type the route already checked — never
   from the uploader's own filename. Otherwise a
   file sent as "image/png" but named "x.html"
   would be saved as .html and served as a web
   page from this site.
========================================== */

const EXT_BY_MIME = {
    "application/pdf": ".pdf",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/vnd.ms-powerpoint": ".ppt",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
    "application/zip": ".zip",
    "application/x-zip-compressed": ".zip",
    "application/epub+zip": ".epub",
    "text/plain": ".txt",
    "audio/mpeg": ".mp3",
    "audio/wav": ".wav",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "video/quicktime": ".mov",
    "video/x-msvideo": ".avi",
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif"
};

// multer `filename` option: random UUID + the extension of the checked type.
function safeFilename(req, file, cb) {
    cb(null, `${crypto.randomUUID()}${EXT_BY_MIME[file.mimetype] || ".bin"}`);
}

// An error caused by what the user sent (wrong file type, etc.). The
// global error handler answers these with 400 and the message itself.
function clientError(message) {
    const err = new Error(message);
    err.clientError = true;
    return err;
}

module.exports = { EXT_BY_MIME, safeFilename, clientError };
