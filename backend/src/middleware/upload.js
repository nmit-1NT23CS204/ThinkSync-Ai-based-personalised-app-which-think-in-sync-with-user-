import multer from "multer";
import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";

// ---------------------------------------------------------------------------
// Multer – keep files in memory so we can stream them directly to Cloudinary
// ---------------------------------------------------------------------------
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
  fileFilter: (_req, file, cb) => {
    const allowed = /image\/(jpeg|jpg|png|gif|webp)|video\/(mp4|webm)/;
    if (allowed.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only images (jpeg, png, gif, webp) and videos (mp4, webm) are allowed."));
    }
  },
});

// ---------------------------------------------------------------------------
// Helper – upload a buffer to Cloudinary via an upload stream (SDK v2 safe)
// ---------------------------------------------------------------------------
export const uploadToCloudinary = (buffer, options = {}) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder ?? "thiksync",
        resource_type: options.resource_type ?? "auto",
        ...options,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });

// ---------------------------------------------------------------------------
// Express middleware – uploads req.file to Cloudinary and attaches the result
// to req.cloudinaryResult.  Use after upload.single() / upload.array() etc.
// ---------------------------------------------------------------------------
export const handleCloudinaryUpload = (folder = "thiksync") =>
  async (req, res, next) => {
    try {
      if (!req.file) return next(); // no file attached – skip silently

      const result = await uploadToCloudinary(req.file.buffer, { folder });

      req.cloudinaryResult = result; // { secure_url, public_id, … }
      next();
    } catch (err) {
      next(err);
    }
  };
