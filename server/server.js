require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const postRoutes = require('./routes/posts');
const uploadRoutes = require('./routes/upload');
const authRoutes = require('./routes/auth');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/posts', postRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);

// Root
app.get('/', (req, res) => res.send('Creator Platform API running!'));

// DB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("Connected to MongoDB Atlas");
  app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));
})
.catch(err => console.error("MongoDB is in Connection Error:", err.message));
