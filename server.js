import express from 'express';
import colors from 'colors';
import dotenv from 'dotenv';
import connectDB from './config/bd.js';
import morgan from 'morgan';

// config env
dotenv.config();

// connect database
connectDB();

// rest object
const app = express();

// middleware
app.use(express.json());
app.use(morgan('dev'));

// routes
app.get("/", (req, res) => {
   res.send("<h1>Request has been sent</h1>");
});

// port
const PORT = process.env.PORT || 8080;

// run server
app.listen(PORT, () => {
   console.log(`Server running on port ${PORT}`.bgCyan.white);
});