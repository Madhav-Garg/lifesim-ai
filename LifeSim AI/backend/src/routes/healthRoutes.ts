import { Router } from 'express';
import { simulateHealth } from '../controllers/healthController';

const router = Router();

router.post('/simulate', simulateHealth);

export default router;
