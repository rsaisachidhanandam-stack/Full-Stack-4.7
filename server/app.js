const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const postRoutes = require('./routes/posts');
const uploadRoutes = require('./routes/upload');
const authRoutes = require('./routes/auth');

const app = express();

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

module.exports = app;
