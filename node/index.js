import express from 'express';
import bodyParser from 'body-parser';
import { authRouter } from './routes/authRoutes.js';
import { problemRouter } from './routes/problemRoutes.js';
import { accountRouter } from './routes/accountRoutes.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRouter);
app.use('/api/problems', problemRouter);
app.use('/api/me', accountRouter);

app.listen(3000, () => console.log('App running on port 3000.'));
