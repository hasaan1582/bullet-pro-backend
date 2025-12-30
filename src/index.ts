import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initializeFirebaseAdmin } from './firebaseAdmin.js';
import generateRouter from './routes/generate.js';
import userRouter from './routes/user.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Firebase Admin
initializeFirebaseAdmin();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount routes
app.use('/api/generate', generateRouter);
app.use('/api/user', userRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
