import React from 'react'
import '../styles/pages.css'
import ThemeToggle from '../components/ThemeToggle'
import axios from 'axios';
import {useNavigate } from 'react-router-dom';


const AdminRegister = () => {

  const navigate = useNavigate();
  const handleSubmit= async (e)=>{
    e.preventDefault();

    const Name = e.target.Name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const Phone = e.target.Phone.value;
    const Address = e.target.Address.value;

    const response = await axios.post("http://localhost:3000/api/auth/admin/register", {
      Name,
      email,
      password,
      Phone,
      Address
    }, { withCredentials: true });
    console.log(response.data);
    navigate('/create-food');

  }

  return (
    <div className="container" role="main" aria-labelledby="admin-register-title">
      <div className="header">
        <div className="header-block">
          <h2 id="admin-register-title">Admin sign up</h2>
          <p>Register an administrator account.</p>
        </div>
        <ThemeToggle />
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="a-Name">Name</label>
          <input id="a-Name" type="text" name="Name" placeholder="Admin Name" />
        </div>

        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" type="email" name="email" placeholder="admin@example.com" />
        </div>

        <div className="field">
          <label htmlFor="a-password">Password</label>
          <input id="a-password" type="password" name="password" placeholder="••••••••" />
        </div>
        <div className="field">
          <label htmlFor="a-Phone">Phone</label>
          <input id="a-Phone" type="text"name="Phone" placeholder="Admin Phone" />
        </div>
        <div className="field">
          <label htmlFor="a-Address">Address</label>
          <input id="a-Address" type="text" name="Address" placeholder="Admin Name" />
        </div>

        <div className="actions">
          <button className="btn" type="submit">Create admin</button>
          <a className="btn secondary" href="/admin/login">Already an admin? Login</a>
        </div>
        <div className="alt-links small">
          <a className="link" href="/user/register">Register as user</a>
        </div>
      </form>
    </div>
  )
}

export default AdminRegister
