import db from '../db';

export const sendActivityEmail = async (activity: any) => {
  try {
    const users = await db('users').where('status', 'active').select('email', 'first_name');
    
    const emailBody = `Dear IN-IT Community member,

An new activity has been published on the IN-IT website:

Event: ${activity.title}
Description: ${activity.description}
Date: ${activity.start_time}
Location: ${activity.location || 'TBA'}

You can view all activities on our website.

Best regards,
IN-IT Community Team`;
    
    console.log('Email to be sent:', emailBody);
    console.log('Recipients:', users.map((u: any) => u.email));
    
    return { success: true, recipients: users.length };
  } catch (error) {
    console.error('Error in sendActivityEmail:', error);
    throw error;
  }
};
