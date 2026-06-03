import { Router } from 'express';
import { Request, Response } from 'express';
import db from '../db';

export const adminRouter = Router();

adminRouter.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await db('users').select(
      'id', 'linkedin_id', 'email', 'first_name', 'last_name', 'display_name',
      'profile_visibility', 'status', 'created_at', 'last_login'
    );
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

adminRouter.patch('/users/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const adminId = req.body.user.id;
    
    const updatedUser = await db('users').where('id', id).update({
      status
    }).returning('*');
    
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await db('moderation_logs').insert({
      admin_id: adminId,
      action_type: 'update_user_status',
      target_type: 'user',
      target_id: id,
      reason: `Status updated to ${status}`
    });
    
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Error updating user status' });
  }
});

adminRouter.get('/friend-nominations', async (req: Request, res: Response) => {
  try {
    const nominations = await db('friend_nominations')
      .select(
        'id', 'nominated_by', 'friend_name', 'friend_email', 'friend_linkedin_profile',
        'nomination_message', 'status', 'approved_by', 'approved_at', 'created_at'
      );
    
    res.json(nominations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching friend nominations' });
  }
});

adminRouter.patch('/friend-nominations/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const adminId = req.body.user.id;
    
    const updatedNomination = await db('friend_nominations').where('id', id).update({
      status,
      approved_by: adminId,
      approved_at: status === 'approved' ? new Date() : null
    }).returning('*');
    
    if (!updatedNomination) {
      return res.status(404).json({ message: 'Friend nomination not found' });
    }
    
    if (status === 'approved') {
      await db('friend_users').insert({
        user_id: updatedNomination.nominated_by,
        friend_id: id
      });
    }
    
    await db('moderation_logs').insert({
      admin_id: adminId,
      action_type: 'update_nomination_status',
      target_type: 'friend_nomination',
      target_id: id,
      reason: `Nomination status updated to ${status}`
    });
    
    res.json(updatedNomination);
  } catch (error) {
    res.status(500).json({ message: 'Error updating nomination' });
  }
});

adminRouter.delete('/content/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const adminId = req.body.user.id;
    
    const content = await db('content').where('id', id).first();
    
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    await db('content').where('id', id).delete();
    
    await db('moderation_logs').insert({
      admin_id: adminId,
      action_type: 'delete_content',
      target_type: 'content',
      target_id: id,
      reason: req.body.reason || 'Content removed by admin'
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting content' });
  }
});

adminRouter.delete('/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const adminId = req.body.user.id;
    
    const user = await db('users').where('id', id).first();
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await db('users').where('id', id).delete();
    
    await db('moderation_logs').insert({
      admin_id: adminId,
      action_type: 'delete_user',
      target_type: 'user',
      target_id: id,
      reason: req.body.reason || 'User deleted by admin'
    });
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user' });
  }
});
