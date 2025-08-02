import express from 'express';
import { getInternData } from '../controllers/internControllers.js';

const router = express.Router();
router.get('/', getInternData);

export default router;
