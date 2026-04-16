import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { env } from './config/env';
import { errorHandler } from './middlewares/error.middleware';
import v1Routes from './routes/v1';

// ── Express App Setup ─────────────────────────

const app = express();

// ── Security Middleware ───────────────────────

app.use(helmet());
app.use(
  cors({
    origin: '*', // Configure for your frontend domain in production
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── Body Parsers ──────────────────────────────

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Request Logging ───────────────────────────

if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ── Static Files (Uploads) ────────────────────

app.use(
  '/uploads',
  express.static(path.resolve(process.cwd(), env.UPLOAD_DIR))
);

// ── Health Check ──────────────────────────────

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'CTEC Member Management API is running',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
});

// ── API Routes (Versioned) ────────────────────

app.use('/api/v1', v1Routes);

// ── 404 Handler ───────────────────────────────

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: 'Route not found',
  });
});

// ── Global Error Handler ──────────────────────

app.use(errorHandler);

export default app;
