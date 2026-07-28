import { Router } from 'express';
import { authenticateToken, requireRole } from '../../middleware/auth';

const router = Router();

router.get('/me', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'User profile endpoint' } });
});

router.patch('/me', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Update user profile endpoint' } });
});

router.get('/', authenticateToken, requireRole('admin'), (req, res) => {
  res.json({ success: true, data: { message: 'List all users endpoint' } });
});

export const userRoutes = router;
