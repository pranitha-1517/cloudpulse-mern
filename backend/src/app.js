import express from 'express';
import cors from 'cors';
import resourceRoutes from './routes/resourceRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, status: 'OK', timestamp: new Date().toISOString() });
});

app.use('/api/resources', resourceRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
