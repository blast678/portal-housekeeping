// // src/pages/Signup.jsx
// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import "./signup.css";

// const Signup = () => {
//   const [form, setForm] = useState({ name: '', email: '', password: '' });
//   const [error, setError] = useState('');
//   const { signup } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       await signup(form);
//       navigate('/dashboard');
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || 'Signup failed';
//       setError(msg);
//     }
//   };

//   return (
//     <div style={{ maxWidth: 420, margin: '30px auto' }}>
//       <h2>Signup</h2>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
//         <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
//         <input name="dob" type="date" placeholder="Date of Birth" value={form.dob} onChange={handleChange} required />
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
//         <button type="submit">Signup</button>
//       </form>
//     </div>
//   );
// };

// export default Signup;
// src/pages/Signup.jsx
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import "../styles/signup.css";

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', dob: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  console.log(form); // This should show all keys INCLUDING "role"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
     // Validate role
  if (!form.role) {
    setError('Please select a role');
    return;
  }
    setLoading(true);
    console.log('Signup data:', form); 
    try {
      await signup(form);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      const   msg = err.response?.data?.message || 'Signup failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <h2 className="signup-title">Create Account</h2>
      {error && <div className="error">{error}</div>}
      <form className="signup-form" onSubmit={handleSubmit}>
      {/* other input fields */}
      <input 
        name="name" 
        placeholder="Full Name" 
        value={form.name} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="email" 
        type="email" 
        placeholder="Email Address" 
        value={form.email} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="dob" 
        type="date" 
        placeholder="Date of Birth" 
        value={form.dob} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="password" 
        type="password" 
        placeholder="Password" 
        value={form.password} 
        onChange={handleChange} 
        required 
      />

      <div className="role-selection">
  <label>
    <input
      type="radio"
      name="role"
      value="customer"
      checked={form.role === 'customer'}
      onChange={handleChange}
    />
    <span>Customer</span>
  </label>
  <label>
    <input
      type="radio"
      name="role"
      value="provider"
      checked={form.role === 'provider'}
      onChange={handleChange}
    />
    <span>Service Provider</span>
  </label>
  <label>
    <input
      type="radio"
      name="role"
      value="admin"
      checked={form.role === 'admin'}
      onChange={handleChange}
    />
    <span>Admin</span>
  </label>
</div>


      <button type="submit" disabled={loading}>
        {loading ? 'Creating Account...' : 'Create Account'}
      </button>
    </form>

      
      <Link to="/login">
        <button type="button" className="login-button">
          Already have an account? Sign In
        </button>
      </Link>
    </div>
  );
};

export default Signup;