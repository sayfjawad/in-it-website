// Import required modules
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import session from 'express-session';
import passport from 'passport';
import winston from 'winston';
import expressWinston from 'express-winston';
import dotenv from 'dotenv';
import { rateLimiter } from './middleware/rateLimiter';
import { authRouter } from './routes/auth';
import { userRouter } from './routes/users';
import { activityRouter } from './routes/activities';
import { friendRouter } from './routes/friends';
import { contentRouter } from './routes/content';
import { adminRouter } from './routes/admin';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Configure logger
const loggerOptions: expressWinston.LoggerOptions = {
  transports: [new winston.transports.Console()],
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  dynamicMeta: (req: Request, res: Response) => {
    return {
      statusCode: res.statusCode,
      user: req.user
    };
  }
};

// Middleware configuration
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(rateLimit(rateLimiter));

app.use(session({
  secret: process.env.JWT_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(expressWinston.logger(loggerOptions));

// API Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'IN-IT Community API', version: '1.0.0' });
});

app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/activities', activityRouter);
app.use('/api/friends', friendRouter);
app.use('/api/content', contentRouter);
app.use('/api/admin', adminRouter);

// Error handling middleware
app.use(expressWinston.errorLogger({
  transports: [new winston.transports.Console()],
  format: winston.format.combine(
    winston.format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss'
    }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  )
}));

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  winston.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
