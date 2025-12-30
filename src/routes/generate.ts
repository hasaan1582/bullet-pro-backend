import { Router, Request, Response } from 'express';

const router = Router();

// POST /api/generate - Generate resume bullets
router.post('/', async (req: Request, res: Response) => {
  // TODO: Add Firebase auth verification
  // TODO: Add canGenerate check
  // TODO: Add LLM call
  
  res.json({ 
    message: 'Generate endpoint ready',
    status: 'not_implemented' 
  });
});

export default router;
