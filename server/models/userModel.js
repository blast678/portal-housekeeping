// server/models/userModel.js
const db = require('../config/db');

// returns [rows]
async function findByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows;
}

async function createUser({ name, email,dob, passwordHash }) {
  const [result] = await db.query(
    'INSERT INTO users (name, email,dob, password) VALUES (?, ?,?, ?)',
    [name, email,dob, passwordHash]
  );
  return result; // insertId etc
}

module.exports = { findByEmail, createUser };
