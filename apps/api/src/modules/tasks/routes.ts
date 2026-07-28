import { Router } from 'express';
import { authenticateToken } from '../../middleware/auth';

const router = Router();

router.get('/', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'List tasks endpoint' } });
});

router.post('/', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Create task endpoint' } });
});

router.put('/:id', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Update task endpoint' } });
});

router.delete('/:id', authenticateToken, (req, res) => {
  res.json({ success: true, data: { message: 'Delete task endpoint' } });
});

export const taskRoutes = router;
