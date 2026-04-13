import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || (err.response?.data?.errors && err.response.data.errors[0]?.msg) || 'Login failed';
      alert(message);
    }
  };

  return (
    <div>
      <h2>Login to Sports Booking</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      <p style={{ textAlign: 'center' }}>Don't have an account? <a href="/register">Register here</a></p>
    </div>
  );
};

export default Login;