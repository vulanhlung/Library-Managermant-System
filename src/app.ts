import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes';

const app = express();

// Cho phép tất cả port localhost/127.0.0.1 (khỏi cần đổi .env mỗi lần)
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        origin.startsWith('http://127.0.0.1') ||
        origin.startsWith('http://localhost')
      ) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  }),
);

app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.send('OK'));

app.use('/api', routes);

app.use((_req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

export default app;
