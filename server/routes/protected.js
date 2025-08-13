// server/routes/protected.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

router.get('/profile', authMiddleware, async (req, res) => {
  // req.user from token
  res.json({ message: 'Protected profile', user: req.user });
});

module.exports = router;
