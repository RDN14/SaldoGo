import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Header from "./components/Header";
import { getUser, logoutUser } from './api/storage'

export default function App(){
  const [user, setUser] = useState(getUser())
  const navigate = useNavigate()

  useEffect(()=> setUser(getUser()), [])

  function handleLogout(){
    logoutUser()
    setUser(null)
    navigate('/login')
  }

  return (
    <div className="min-h-screen">
      <Header user={user} onLogout={handleLogout} />
      <div className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login onLogin={(u)=>{ setUser(u); navigate('/') }} />} />
          <Route path="/register" element={<Register onRegister={(u)=>{ setUser(u); navigate('/') }} />} />
          <Route path="/" element={ user ? <Dashboard user={user}/> : <Login onLogin={(u)=>{ setUser(u); navigate('/') }} /> } />
          <Route path="/profile" element={ user ? <Profile user={user} onUpdate={(u)=>setUser(u)} /> : <Login />} />
        </Routes>
      </div>
    </div>
  )
}
