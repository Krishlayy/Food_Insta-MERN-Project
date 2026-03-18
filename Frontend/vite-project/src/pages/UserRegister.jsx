import React from 'react'
import '../styles/pages.css'
import ThemeToggle from '../components/ThemeToggle'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const username = e.target.username.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register', {
      username,
      email,
      password
  }
  , { withCredentials: true }); 
  console.log(response.data);
  navigate('/');
  }

  return (
    <div className="container" role="main" aria-labelledby="user-register-title">
      <div className="header">
        <div className="header-block">
          <h2 id="user-register-title">Create your account</h2>
          <p>Register as a user to access personalized features.</p>
        </div>
        <ThemeToggle />
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="u-name">username</label>
          <input id="u-name" name="username" type="text" placeholder="Jane Doe" />
        </div>

        <div className="field">
          <label htmlFor="u-email">Email</label>
          <input id="u-email" name="email" type="email" placeholder="jane@example.com" />
        </div>

        <div className="field">
          <label htmlFor="u-password">Password</label>
          <input id="u-password" name="password" type="password" placeholder="••••••••" />
        </div>

        <div className="actions">
          <button className="btn" type="submit">Create account</button>
          <a className="btn secondary" href="/user/login">Already have an account? Login</a>
        </div>

        <div className="alt-links small">
          <a className="link" href="/admin/register">Register as admin</a>
        </div>
        <div className="small">By continuing, you agree to our <a className="link" href="#">Terms</a>.</div>
      </form>
    </div>
  )
}

export default UserRegister;
