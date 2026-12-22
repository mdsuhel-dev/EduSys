import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import config from './config/config.js';

const app = express();

app.use(cors({ origin: config.CLIENT_URL, credentials: true }));
app.use(cookieParser(config.COOKIE_SECRET));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

export default app;
