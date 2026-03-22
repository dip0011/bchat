import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import roomRoutes from './routes/rooms';
import userRoutes from './routes/user';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/user', userRoutes);

app.use(errorHandler);

export default app;
