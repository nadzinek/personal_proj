import { Router } from 'express';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.get('/', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'List schedules endpoint' } });
});

router.post('/', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Create schedule endpoint' } });
});

router.put('/:id', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Update schedule endpoint' } });
});

router.delete('/:id', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Delete schedule endpoint' } });
});

export const scheduleRoutes = router;
