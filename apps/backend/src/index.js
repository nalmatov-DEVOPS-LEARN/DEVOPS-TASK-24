import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
// routes
import helloRoutes from './routes/hello.js';
import awsRoutes from './routes/aws.js';
// db
import { createTable } from './db/migrations.js';

dotenv.config();

const PORT = 8000;
const app = express();

app.use(cors());
app.use(express.json());
// routes
app.use('/api/hello/', helloRoutes);
app.use('/api/aws/vm/', awsRoutes);

app.listen(PORT, '0.0.0.0', async () => {
  await createTable();
  console.log(`Server running on: http://localhost:${PORT}`)
});
