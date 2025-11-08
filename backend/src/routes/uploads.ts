import { randomUUID } from 'crypto';
import path from 'path';
import fs from 'fs';
import express, { type Request, type Response } from 'express';
import multer, { type Multer } from 'multer';
import { requireAdmin } from '../middleware/requireAdmin';
import { UPLOAD_DIR } from '../config';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '';
    const safeExt = ext.slice(0, 8); // limit extremely long extensions
    cb(null, `${randomUUID()}${safeExt.toLowerCase()}`);
  },
});

const upload: Multer = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8MB
    files: 10,
  },
});

router.post('/', requireAdmin, upload.array('files', 10), (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) ?? [];
  const payload = files.map((file) => ({
    originalName: file.originalname,
    filename: file.filename,
    size: file.size,
    mimeType: file.mimetype,
    url: `/uploads/${file.filename}`,
  }));

  res.status(201).json({ files: payload });
});

export default router;


