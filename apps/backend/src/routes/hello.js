import { Router } from 'express';

const router = new Router();

router.post('/', (req, res) => {
  const name = req.body.name || '';
  res.json({ 'system-response': `Hello, ${name}!` });
});

export default router;
