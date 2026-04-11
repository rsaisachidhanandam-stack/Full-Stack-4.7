require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;

// DB URI Switch Logic
const DB_URI = process.env.NODE_ENV === 'test' 
  ? process.env.MONGO_URI_TEST 
  : process.env.MONGO_URI;

// DB Connection
mongoose.connect(DB_URI)
.then(() => {
  console.log(`Connected to MongoDB Atlas (${process.env.NODE_ENV || 'development'})`);
  // Only start server if not in test mode
  if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => console.log(`Backend Server running on port ${PORT}`));
  }
})
.catch(err => console.error("MongoDB is in Connection Error:", err.message));
