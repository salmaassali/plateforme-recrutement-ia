const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Format de fichier non autorisé. Utilisez PDF, JPG ou PNG.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 Mo max
});

/**
 * Upload un fichier vers Cloudinary
 * @param {Object} file - Le fichier Multer (buffer)
 * @param {string} dossier - "cvs" ou "diplomes"
 * @returns {Promise<string>} - L'URL publique sécurisée du fichier
 */
const uploadToCloudinary = (file, dossier) => {
  return new Promise((resolve, reject) => {
    let cld_upload_stream = cloudinary.uploader.upload_stream(
      {
        folder: `recrutement-ai/${dossier}`,
        resource_type: 'auto'
      },
      (error, result) => {
        if (result) {
          resolve(result.secure_url);
        } else {
          reject(error);
        }
      }
    );

    streamifier.createReadStream(file.buffer).pipe(cld_upload_stream);
  });
};

module.exports = { upload, uploadToCloudinary };
