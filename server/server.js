import express from "express";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import authrouter from './routes/authroutes.js';
import userrouter from "./routes/userroute.js";

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = 'localhost';

// DB connection
connectDB();

// Middleware
app.use(cors({
  credentials: true,
  origin: 'http://localhost:5173', // ✅ correct and no slash at end
}));

app.use(express.json());
app.use(cookieParser());

// API Routes
app.use('/api', authrouter);
app.use('/api/user', userrouter);

app.get('/', (req, res) => {
  res.send('API is working ✅');
});

// Start server
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);

});
