import React from 'react'
import '../styles/pages.css'
import ThemeToggle from '../components/ThemeToggle'
import axios from 'axios';
import {useNavigate } from 'react-router-dom';

const UserLogin = () => {

  const navigate = useNavigate();
  const handleSubmit= async (e)=>{
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const response = await axios.post("http://localhost:3000/api/auth/user/login", {
      email,
      password
    }, { withCredentials: true });
    localStorage.setItem('token', response.data.token);

    console.log(response.data);

    navigate("/");

  }
  return (
    <div className="container" role="main" aria-labelledby="user-login-title">
      <div className="header">
        <div className="header-block">
          <h2 id="user-login-title">Welcome back</h2>
          <p>Login to continue to your account.</p>
        </div>
        <ThemeToggle />
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="u-email">Email</label>
          <input id="u-email" type="email" name="email" placeholder="jane@example.com" />
        </div>

        <div className="field">
          <label htmlFor="u-password">Password</label>
          <input id="u-password" type="password" name="password" placeholder="••••••••" />
        </div>

        <div className="actions">
          <button className="btn" type="submit">Sign in</button>
          <a className="btn secondary" href="/user/register">Create account</a>
        </div>

        <div className="small"><a className="link" href="#">Forgot password?</a></div>
        <div className="alt-links small">
          <a className="link" href="/admin/register">Register as admin</a>
        </div>
      </form>
    </div>
  )
}

export default UserLogin
