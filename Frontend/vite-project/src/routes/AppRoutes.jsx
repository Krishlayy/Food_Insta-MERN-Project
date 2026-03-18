import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import AdminRegister from '../pages/AdminRegister'
import AdminLogin from '../pages/AdminLogin'
import Home from '../pages/general/Home'
import CreateFood from '../pages/food-partner/CreateFood'
import Profile from '../pages/food-partner/Profile'
import Saved from '../pages/general/Saved'
import CommentsPage from '../pages/CommentsPage'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/create-food" element={<CreateFood />} />
        <Route path="/food-partener/:id" element={<Profile/>} />
        <Route path="/saved" element={<Saved/>} />
        <Route path="comments/:videoId" element={<CommentsPage/>} />
      </Routes>
    </Router>
  )
}

export default AppRoutes
