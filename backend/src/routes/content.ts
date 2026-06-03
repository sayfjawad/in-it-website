import { Router } from 'express';
import { Request, Response } from 'express';
import db from '../db';

export const contentRouter = Router();

contentRouter.get('/', async (req: Request, res: Response) => {
  try {
    const userId = req.body.user.id;
    const user = await db('users').where('id', userId).first();
    
    let contentQuery = db('content')
      .select('id', 'user_id', 'type', 'title', 'body', 'metadata', 'is_published', 'is_public', 'created_at')
      .where('user_id', userId);
    
    if (user?.status === 'admin') {
      contentQuery = db('content').select('*');
    }
    
    const content = await contentQuery.orderBy('created_at', 'desc');
    
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching content' });
  }
});

contentRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { type, title, body, metadata, isPublished, isPublic } = req.body;
    const userId = req.body.user.id;
    
    const [content] = await db('content').insert({
      user_id: userId,
      type,
      title,
      body,
      metadata: metadata || {},
      is_published: isPublished || false,
      is_public: isPublic || false
    }).returning('*');
    
    res.status(201).json(content);
  } catch (error) {
    res.status(500).json({ message: 'Error creating content' });
  }
});

contentRouter.patch('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedContent = await db('content').where('id', id).update(updates).returning('*');
    
    if (!updatedContent) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    res.json(updatedContent);
  } catch (error) {
    res.status(500).json({ message: 'Error updating content' });
  }
});
