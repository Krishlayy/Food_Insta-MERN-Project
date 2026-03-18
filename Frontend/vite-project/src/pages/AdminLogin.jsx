import React from 'react'
import '../styles/pages.css'
import ThemeToggle from '../components/ThemeToggle'
import axios from 'axios';
import {useNavigate } from 'react-router-dom';





const AdminLogin = () => {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post("http://localhost:3000/api/auth/admin/login", {
      email,
      password
    }, { withCredentials: true });

    console.log(response.data);

    navigate("/create-food");
  }


  return (
    <div className="container" role="main" aria-labelledby="admin-login-title">
      <div className="header">
        <div className="header-block">
          <h2 id="admin-login-title">Admin sign in</h2>
          <p>Sign in to access the admin dashboard.</p>
        </div>
        <ThemeToggle />
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" type="email" name="email" placeholder="admin@example.com" />
        </div>

        <div className="field">
          <label htmlFor="a-password">Password</label>
          <input id="a-password" type="password" name="password" placeholder="••••••••" />
        </div>

        <div className="actions">
          <button className="btn" type="submit">Sign in</button>
          <a className="btn secondary" href="/admin/register">Create admin</a>
        </div>
        <div className="alt-links small">
          <a className="link" href="/user/register">Register as user</a>
        </div>
      </form>
    </div>
  )
}

export default AdminLogin
  