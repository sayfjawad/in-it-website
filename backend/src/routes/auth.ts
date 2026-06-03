import { Router } from 'express';
import passport from 'passport';
import { Strategy as LinkedInStrategy } from 'passport-oauth2';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db';
import dotenv from 'dotenv';

dotenv.config();

passport.use(new LinkedInStrategy({
  authorizationURL: 'https://www.linkedin.com/oauth/v2/authorization',
  tokenURL: 'https://www.linkedin.com/oauth/v2.accessToken',
  clientID: process.env.LINKEDIN_CLIENT_ID,
  clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
  callbackURL: process.env.LINKEDIN_CALLBACK_URL,
  scope: ['r_emailaddress', 'r_liteprofile'],
  state: true
}, async (accessToken: string, refreshToken: string, profile: any, done: any) => {
  try {
    const email = profile.emails ? profile.emails[0].value : null;
    const firstName = profile.name ? profile.name.givenName : null;
    const lastName = profile.name ? profile.name.familyName : null;
    const linkedinId = profile.id;
    
    let user = await db('users').where('linkedin_id', linkedinId).first();
    
    if (!user) {
      user = await db('users').insert({
        id: uuidv4(),
        linkedin_id: linkedinId,
        email: email,
        first_name: firstName,
        last_name: lastName,
        display_name: `${firstName} ${lastName}`,
        status: 'requested'
      }).returning('*');
    }
    
    await db('users').where('linkedin_id', linkedinId).update({
      last_login: new Date()
    });
    
    const token = jwt.sign(
      { userId: user.id, email: user.email, status: user.status },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    
    return done(null, { user, token });
  } catch (error) {
    return done(error, null);
  }
}));

passport.serializeUser((user: any, done) => {
  done(null, user);
});

passport.deserializeUser((user: any, done) => {
  done(null, user);
});

export const authRouter = Router();

authRouter.get('/linkedin', passport.authenticate('linkedin'));

authRouter.get('/linkedin/callback',
  passport.authenticate('linkedin', { failureRedirect: '/login-failed' }),
  (req: Request, res: Response) => {
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard`);
  }
);

authRouter.get('/login-failed', (req: Request, res: Response) => {
  res.status(401).json({ message: 'Login failed' });
});

authRouter.get('/logout', (req: Request, res: Response) => {
  req.logout(() => {
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  });
});

authRouter.get('/session', (req: Request, res: Response) => {
  if (req.user) {
    res.json({ authenticated: true, user: req.user });
  } else {
    res.json({ authenticated: false });
  }
});
