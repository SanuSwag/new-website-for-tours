import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import { UPLOAD_DIR } from './config';
import servicesRouter from './routes/services';
import yachtsRouter from './routes/yachts';
import carsRouter from './routes/cars';
import blogRouter from './routes/blog';
import authRouter from './routes/auth';
import uploadsRouter from './routes/uploads';
import waterSportsRouter from './routes/watersports';
import contentRouter from './routes/content';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

app.use('/uploads', express.static(UPLOAD_DIR, { setHeaders: (res) => res.set('Cache-Control', 'public, max-age=2592000') }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRouter);
app.use('/uploads', uploadsRouter);
app.use('/services', servicesRouter);
app.use('/yachts', yachtsRouter);
app.use('/cars', carsRouter);
app.use('/blog', blogRouter);
app.use('/watersports', waterSportsRouter);
app.use('/content', contentRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
