// // src/pages/Login.jsx
// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       await login(form);
//       navigate('/dashboard');
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || 'Login failed';
//       setError(msg);
//     }
//   };

//   return (
//     <div style={{ maxWidth: 420, margin: '30px auto' }}>
//       <h2>Login</h2>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// // export default Login;
//Code 2
// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';  // <-- adjust path if needed
// import { useNavigate } from 'react-router-dom';


// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   // Mock AuthContext and navigate - replace with your actual imports
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     if (error) setError('');
//   };

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const studentIdRegex = /^[A-Z0-9]{6,12}$/i;
//     return emailRegex.test(email) || studentIdRegex.test(email);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!form.email.trim()) {
//       setError('Please enter your email or student ID');
//       return;
//     }

//     if (!validateEmail(form.email)) {
//       setError('Please enter a valid email or student ID');
//       return;
//     }

//     if (!form.password) {
//       setError('Please enter your password');
//       return;
//     }

//     if (form.password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       return;
//     }

//     setLoading(true);
    
//     try {
//       // Replace with your actual login call
//       // await login(form);
//       // navigate('/dashboard');
      
//       // Mock API call for demo
//       await new Promise(resolve => setTimeout(resolve, 2000));
//       alert('Login successful! (This is a demo - integrate with your AuthContext)');
      
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-5" 
//          style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
//       <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-3xl p-10 shadow-2xl w-full max-w-md transform transition-all duration-300 hover:shadow-3xl hover:-translate-y-1">
        
//         {/* Logo Section */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-indigo-600 mb-2">📚 EduPortal</h1>
//           <p className="text-gray-600">Student Login Portal</p>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
//             {error}
//           </div>
//         )}

//         {/* Login Form */}
//         <div>
//           {/* Email Field */}
//           <div className="mb-6">
//             <label className="block text-gray-700 font-semibold mb-2 text-sm">
//               Email or Student ID
//             </label>
//             <input
//               type="text"
//               name="email"
//               placeholder="Enter your email or student ID"
//               value={form.email}
//               onChange={handleChange}
//               className={`w-full px-5 py-4 border-2 rounded-xl text-base transition-all duration-300 bg-gray-50 focus:outline-none focus:border-indigo-500 focus:bg-white focus:shadow-lg ${
//                 error && !validateEmail(form.email) && form.email ? 'border-red-500 bg-red-50' : 'border-gray-200'
//               }`}
//               required
//             />
//           </div>

//           {/* Password Field */}
//           <div className="mb-6">
//             <label className="block text-gray-700 font-semibold mb-2 text-sm">
//               Password
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Enter your password"
//                 value={form.password}
//                 onChange={handleChange}
//                 className={`w-full px-5 py-4 border-2 rounded-xl text-base transition-all duration-300 bg-gray-50 focus:outline-none focus:border-indigo-500 focus:bg-white focus:shadow-lg ${
//                   error && form.password.length < 6 && form.password ? 'border-red-500 bg-red-50' : 'border-gray-200'
//                 }`}
//                 required
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xl text-gray-500 hover:text-indigo-600 transition-colors duration-300"
//               >
//                 {showPassword ? '🙈' : '👁️'}
//               </button>
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className={`w-full py-4 text-white font-semibold text-lg rounded-xl transition-all duration-300 flex items-center justify-center ${
//               loading 
//                 ? 'bg-indigo-400 cursor-not-allowed opacity-80' 
//                 : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:-translate-y-0.5'
//             }`}
//           >
//             {loading && (
//               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
//             )}
//             <span>{loading ? 'Signing In...' : 'Sign In'}</span>
//           </button>
//         </div>

//         {/* Divider */}
//         <div className="relative text-center my-8">
//           <div className="absolute inset-0 flex items-center">
//             <div className="w-full border-t border-gray-200"></div>
//           </div>
//           <div className="relative bg-white px-6">
//             <span className="text-gray-500 text-sm">New to EduPortal?</span>
//           </div>
//         </div>

//         {/* Signup Link */}
//         <div className="text-center">
//           <p className="text-gray-600 text-sm">
//             Don't have an account?{' '}
//             <button
//               onClick={() => {
//                 // Replace with actual navigation
//                  navigate('/signup');
//                 alert('Navigate to signup page - integrate with your router');
//               }}
//               className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition-colors duration-300"
//             >
//               Create Account
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
//Code 3
import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext"; // adjust path if needed
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const Login = () => {
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const identifier = form.identifier.trim(); // keep password untrimmed
    const password = form.password;

    if (!identifier || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      let success;

      // Try common pattern 1: login({ ... })
      try {
        success = await login({
          identifier,       // if backend expects 'identifier'
          email: identifier, // if it expects 'email'
          username: identifier, // or 'username'
          password,
        });
      } catch (e1) {
        // Fallback pattern 2: login(identifier, password)
        success = await login(identifier, password);
      }

      if (success) {
        navigate("/dashboard");
      } else {
        setError("Invalid username/email or password.");
      }
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          name="identifier"
          placeholder="Email or Username"
          value={form.identifier}
          onChange={handleChange}
          autoComplete="username"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Log In"}
        </button>
      </form>

      <button
        type="button"
        className="signup-button"
        onClick={() => navigate("/signup")}
      >
        Create an account
      </button>
    </div>
  );
};

export default Login;
