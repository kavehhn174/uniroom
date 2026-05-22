const fs = require('fs');
const path = require('path');
const multer = require('multer');
const config = require('../../config/index');

const uploadDir = path.join(__dirname, '../../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// TODO: swap storage adapter for cloud storage in production
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname) || '';
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (!config.uploads.allowedImageTypes.includes(file.mimetype)) {
    return cb(new Error('Unsupported file type'), false);
  }
  return cb(null, true);
};

exports.uploadImage = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.uploads.maxFileSizeMb * 1024 * 1024 }
});
