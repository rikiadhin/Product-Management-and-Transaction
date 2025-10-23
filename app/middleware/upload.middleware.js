const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../storage/uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    // misal kita mau nama file sama dengan product_name + timestamp
    const productName = req.body.product_name?.replace(/\s+/g, '-').toLowerCase() || 'product';
    const uniqueSuffix = Date.now();
    const filename = `${productName}-${uniqueSuffix}${path.extname(file.originalname)}`;

    // simpan filename ini di req agar bisa masuk ke database
    file.customFilename = filename;
    cb(null, filename);
  }
});

const upload = multer({ storage });

module.exports = upload;
