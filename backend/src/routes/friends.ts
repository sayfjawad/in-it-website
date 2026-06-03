import { Router } from 'express';
import { Request, Response } from 'express';
import db from '../db';

export const friendRouter = Router();

friendRouter.get('/', async (req: Request, res: Response) => {
  try {
    const friends = await db('friend_users')
      .select('friend_users.id', 'friend_users.user_id', 'friend_users.friend_id', 'friend_users.created_at', 'friend_nominations.friend_name', 'friend_nominations.friend_email', 'friend_nominations.status as nomination_status')
      .join('friend_nominations', 'friend_users.friend_id', 'friend_nominations.id')
      .where('friend_users.user_id', req.body.user.id);
    
    res.json(friends);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching friends' });
  }
});

friendRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { friendName, friendEmail, linkedinProfile, nominationMessage } = req.body;
    const userId = req.body.user.id;
    
    const [nomination] = await db('friend_nominations').insert({
      nominated_by: userId,
      friend_name: friendName,
      friend_email: friendEmail,
      friend_linkedin_profile: linkedinProfile,
      nomination_message: nominationMessage,
      status: 'pending'
    }).returning('*');
    
    res.status(201).json(nomination);
  } catch (error) {
    res.status(500).json({ message: 'Error creating friend nomination' });
  }
});

friendRouter.patch('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { friendName, friendEmail, linkedinProfile } = req.body;
    
    const updatedNomination = await db('friend_nominations').where('id', id).update({
      friend_name: friendName,
      friend_email: friendEmail,
      friend_linkedin_profile: linkedinProfile
    }).returning('*');
    
    if (!updatedNomination) {
      return res.status(404).json({ message: 'Friend nomination not found' });
    }
    
    res.json(updatedNomination);
  } catch (error) {
    res.status(500).json({ message: 'Error updating friend nomination' });
  }
});

friendRouter.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await db('friend_nominations').where('id', id).delete();
    
    if (!deleted) {
      return res.status(404).json({ message: 'Friend nomination not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting friend nomination' });
  }
});
