// models/serviceModel.js
const db = require('../config/db');

// CREATE
async function createService({ provider_id, title, price, time_req }) {
  const [result] = await db.query(
    'INSERT INTO services (provider_id, title, price, time_req) VALUES (?, ?, ?, ?)',
    [provider_id, title, price, time_req]
  );
  return result;
}


// READ by name
async function findByService(id) {
  const [rows] = await db.query('SELECT * FROM Services WHERE id = ?', [id]);
  return rows;
}

// DELETE by name
async function delService(id) {
  const [result] = await db.query('DELETE FROM Services WHERE id = ?', [id]);
  return result;
}

// UPDATE by name
async function updService(id,title, price, time_req) {
  const [result] = await db.query(
    'UPDATE Services SET title =?,price = ?, time_req = ? WHERE id = ?',
    [title,price, time_req, id]
  );
  return result;
}

// READ all
async function getAllServices() {
  const [rows] = await db.query('SELECT * FROM Services');
  return rows;
}

module.exports = { createService, findByService, delService, updService, getAllServices };
