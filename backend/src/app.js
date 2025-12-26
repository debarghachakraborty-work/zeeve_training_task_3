import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import cors from 'cors';
import billsRoutes from './routes/bills.routes.js';
import authRoutes from './routes/auth.routes.js';
import { protectedRoute } from './middleware/auth.middleware.js';
import createBillTable from '../data/createBillTable.js';
import createUserTable from '../data/createUserTable.js';
import createOtpTable from '../data/createOtpTable.js';
import optionsRoutes from './routes/options.routes.js';
import { createOptionsTable } from '../data/createOptionsTable.js';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

createUserTable();
createBillTable();
createOtpTable();
createOptionsTable();
app.get('/', (req, res) => res.json({ message: 'API is running' }));

app.use('/api/auth', authRoutes);
// All /api/bills routes require authentication
app.use('/api/bills', protectedRoute, billsRoutes);

app.use('/api/options', protectedRoute, optionsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});