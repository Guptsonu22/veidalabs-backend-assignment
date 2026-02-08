import express from 'express';
import { askJiji } from '../controllers/jijiController.js';

const router = express.Router();

router.post('/ask-jiji', askJiji);

export default router;
