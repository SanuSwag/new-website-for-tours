import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import servicesRouter from './routes/services';
import yachtsRouter from './routes/yachts';
import carsRouter from './routes/cars';
import blogRouter from './routes/blog';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/services', servicesRouter);
app.use('/yachts', yachtsRouter);
app.use('/cars', carsRouter);
app.use('/blog', blogRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
