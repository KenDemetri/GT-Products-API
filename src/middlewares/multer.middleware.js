import multer from 'multer';
import path from 'path';

// Ensure uploads directory exists when running (multer will create files but directory should exist)
// We won't create it here to avoid side-effects; create manually or via script.

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

export default upload;
