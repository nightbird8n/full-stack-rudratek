import express from 'express';
import cors from 'cors';
import { projectRoutes } from './routes/projects.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/projects', projectRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
