import { Router } from 'express';
import authRoutes from './auth.routes';
import memberRoutes from './member.routes';

// ── V1 Route Aggregator ──────────────────────

const router = Router();

router.use('/auth', authRoutes);
router.use('/members', memberRoutes);

export default router;
