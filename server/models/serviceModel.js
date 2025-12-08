  // models/serviceModel.js
const db = require('../config/db');

// CREATE
async function createService({ provider_id, title, description=null, category=null, price, time_req }) {
  const sql = `
    INSERT INTO services (
      provider_id, title, description, category, price, time_req
    ) VALUES (?, ?, ?, ?, ?, ?)
  `;
  const [result] = await db.query(sql, [provider_id, title, description, category, price, time_req]);
  return result;
}


// READ by ID - FIXED FUNCTION NAME
async function findById(id) {
  const [rows] = await db.query('SELECT * FROM services WHERE id = ?', [id]);
  return rows[0]; // Return single service, not array
}

// READ by name
async function findByService(id) {
  const [rows] = await db.query('SELECT * FROM Services WHERE id = ?', [id]);
  return rows;
}
// DELETE by ID
async function delService(id) {
  const [result] = await db.query('DELETE FROM services WHERE id = ?', [id]);
  return result;
}

// UPDATE by ID
async function updService(id, title, price, time_req) {
  const [result] = await db.query(
    'UPDATE services SET title = ?, price = ?, time_req = ? WHERE id = ?',
    [title, price, time_req, id]
  );
  return result;
}

// READ all
async function getAllServices() {
  const [rows] = await db.query('SELECT * FROM services');
  return rows;
}

// FIXED EXPORTS - Added findById
module.exports = { 
  createService, 
  findById,        // NEW - matches controller call
  findByService,   // Keep old one if used elsewhere
  delService, 
  updService, 
  getAllServices 
};
