import express from 'express';
import cors from 'cors';
import jijiRoutes from './routes/jijiRoutes.js';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Serve static files from the 'public' directory (taking into account we are in src/)
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/v1', jijiRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.send('Learn with Jiji Backend Service is Running!');
});

export default app;
