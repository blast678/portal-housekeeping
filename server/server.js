// server/server.js
require('dotenv').config(); // must be first so config/db sees env too
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const serviceRoutes = require('./routes/serviceRoutes');
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use('/api/services', serviceRoutes);
// root simple test
app.get('/', (req, res) => res.send('Housekeeping Portal API running'));
const bookingRoutes = require('./routes/bookingRoutes');
app.use('/api/bookings', bookingRoutes);

// mount routes
app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);

// test DB connection on startup
(async () => {
  try {
    const conn = await db.getConnection();
    conn.release();
    console.log('✅ MySQL connected');
  } catch (err) {
    console.error('❌ MySQL connection error:', err);
  }
})();

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
