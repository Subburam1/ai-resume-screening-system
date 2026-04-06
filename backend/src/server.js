import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { connectDatabase } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import analyzeRoutes from './routes/analyzeRoutes.js';
import { ensureDemoUser } from './services/seedDemoUser.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_resume_screening';

app.use(cors({ origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'ai-resume-screening-backend' });
});

app.use('/auth', authRoutes);
app.use('/', analyzeRoutes);

app.use((err, _req, res, _next) => {
  if (err instanceof Error && err.message.includes('File too large')) {
    return res.status(400).json({ message: 'File is too large. Max size is 5MB.' });
  }

  return res.status(500).json({ message: 'Unexpected server error.' });
});

connectDatabase(mongoUri).then(async () => {
  await ensureDemoUser();
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
});
