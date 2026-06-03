import { Router } from 'express';
import { Request, Response } from 'express';
import db from '../db';

export const userRouter = Router();

userRouter.get('/', async (req: Request, res: Response) => {
  try {
    const users = await db('users').select('id', 'email', 'first_name', 'last_name', 'display_name', 'profile_visibility', 'status', 'created_at');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

userRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await db('users').where('id', id).first('id', 'email', 'first_name', 'last_name', 'display_name', 'profile_visibility', 'status', 'created_at');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user' });
  }
});

userRouter.patch('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { profileVisibility, displayName } = req.body;
    
    const updatedUser = await db('users').where('id', id).update({
      profile_visibility: profileVisibility,
      display_name: displayName
    }).returning('*');
    
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Error updating user' });
  }
});
