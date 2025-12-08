// server/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findByEmail, createUser } = require('../models/userModel');

function createToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
}

exports.signupUser = async (req, res) => {
  try {
    const { name, email, dob, password, role } = req.body;
    console.log('Signup role:', role); 
    if (!name || !email || !dob || !password || !role) {
      return res.status(400).json({ message: 'Name, email, dob, password, and role are required' });
    }

    // Validate role value
    if (!['customer', 'provider','admin'].includes(role)) {
      return res.status(400).json({ message: 'Role must be either customer or provider or admin' });
    }

    // check if email already registered
    const existing = await findByEmail(email);
    if (existing.length > 0) return res.status(409).json({ message: 'Email already registered' });

    // hash password and create user
    const hashed = await bcrypt.hash(password, 10);
    const result = await createUser({ name, email, dob, passwordHash: hashed, role });

    const token = createToken({ id: result.insertId, name, email, dob, role });

    return res.status(201).json({ message: 'Signup successful', token });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

exports.delUser=async(req,res)=>{
  try{
    const{email}=req.body;
    if(!email) return res.status(400).json({message:'Email is required'})
    const exist=await findByEmail(email);
    if(!exist||exist.length==0)return res.status(409).json({message:'Email not found'})
    await delEmail(email);
    return res.status(200).json({message:'Deleted successfully'})
  }catch(err){
    console.error('Delete Error: ',err);
    return res.status(500).json({message:'Error on Server'})
  }

}
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const rows = await findByEmail(email);
    if (rows.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    console.log(user);  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = createToken({ id: user.id, name: user.name, email: user.email,role:user.role });

    return res.status(200).json({ message: 'Login successful', token });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
