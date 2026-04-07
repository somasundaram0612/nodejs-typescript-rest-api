import 'reflect-metadata';
import express, { Request, Response, NextFunction } from 'express';
import { AppDataSource } from './config/database';
import { User } from './entity/User';

// Extend Request for user
// interface CustomRequest extends Request {
//   user?: { id: number };
// }

const app = express();
const PORT = 3000;

app.use(express.json());

// Test route
app.get('/', (req: Request, res: Response) => {
  res.send('Server is running 🚀');
});

// Get users from DB
app.get('/users', async (req: Request, res: Response) => {
  const repo = AppDataSource.getRepository(User);
  const users = await repo.find();
  res.json(users);
});

// Create user
app.post('/users', async (req: Request, res: Response) => {
  const repo = AppDataSource.getRepository(User);

  const user = repo.create(req.body);
  await repo.save(user);

  res.json(user);
});

// Error middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Start server AFTER DB connect
AppDataSource.initialize()
  .then(() => {
    console.log('DB Connected ✅');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB Error ❌', err);
  });