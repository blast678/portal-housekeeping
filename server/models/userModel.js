// server/models/userModel.js
const db = require('../config/db');

// returns [rows]
async function findByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows;
}
async function delEmail(email) {
  const [rows] = await db.query('Delete FROM users WHERE email = ?', [email]);
  return rows;
}

async function createUser({ name, email, dob, passwordHash, role }) {
  const [result] = await db.query(
    'INSERT INTO users (name, email, dob, password, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, dob, passwordHash, role]
  );
  console.log('Role saved:', role);
  return result;
}

module.exports = { findByEmail, createUser,delEmail };
