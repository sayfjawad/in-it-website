import { Router } from 'express';
import { Request, Response } from 'express';
import db from '../db';
import { sendActivityEmail } from '../services/emailService';

export const activityRouter = Router();

activityRouter.get('/', async (req: Request, res: Response) => {
  try {
    const activities = await db('activities')
      .select('id', 'title', 'description', 'start_time', 'end_time', 'location', 'is_public', 'created_by', 'created_at')
      .orderBy('start_time', 'asc');
    
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching activities' });
  }
});

activityRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const activity = await db('activities').where('id', id).first();
    
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }
    
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching activity' });
  }
});

activityRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { title, description, startTime, endTime, location, isPublic } = req.body;
    const createdBy = req.body.user.id;
    
    const [activity] = await db('activities').insert({
      title,
      description,
      start_time: startTime,
      end_time: endTime,
      location,
      is_public: isPublic,
      created_by: createdBy
    }).returning('*');
    
    if (isPublic) {
      await sendActivityEmail(activity);
    }
    
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: 'Error creating activity' });
  }
});

activityRouter.patch('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const updatedActivity = await db('activities').where('id', id).update(updates).returning('*');
    
    if (!updatedActivity) {
      return res.status(404).json({ message: 'Activity not found' });
    }
    
    res.json(updatedActivity);
  } catch (error) {
    res.status(500).json({ message: 'Error updating activity' });
  }
});

activityRouter.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await db('activities').where('id', id).delete();
    
    if (!deleted) {
      return res.status(404).json({ message: 'Activity not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting activity' });
  }
});
