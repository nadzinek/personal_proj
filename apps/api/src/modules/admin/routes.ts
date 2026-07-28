import { Router } from 'express';
import { authenticateToken, requireRole } from '../../middleware/auth';

const router = Router();

router.get('/activity-log', authenticateToken, requireRole('admin'), (req, res) => {
  res.json({ success: true, data: { message: 'Activity log endpoint' } });
});

router.get('/stats', authenticateToken, requireRole('admin'), (req, res) => {
  res.json({ success: true, data: { message: 'Admin stats endpoint' } });
});

router.put('/content/:id', authenticateToken, requireRole('admin'), (req, res) => {
  res.json({ success: true, data: { message: 'Update content endpoint' } });
});

export const adminRoutes = router;
