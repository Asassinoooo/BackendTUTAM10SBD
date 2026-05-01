require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/api', authRoutes);         // /api/register, /api/login
app.use('/api/users', userRoutes);   // /api/users/:id
app.use('/api/chat', chatRoutes);    // /api/chat/:userId

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
