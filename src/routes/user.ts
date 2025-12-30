import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/user - Get current user info
router.get('/', async (req: Request, res: Response) => {
  // TODO: Add Firebase auth verification
  // TODO: Return user record from Firestore
  
  res.json({ 
    message: 'User endpoint ready',
    status: 'not_implemented' 
  });
});

export default router;
