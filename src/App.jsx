import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateProject from './pages/CreateProject'
import ProjectDetail from './pages/ProjectDetail'
import Profile from './pages/Profile'
import { useAuth } from './hooks/useAuth'

export default function App(){
  const { user, signOut } = useAuth()
  return (
    <div>
      <nav className="nav">
        <Link to="/">CampusConnect</Link>
        <div>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/create">Create Project</Link>
              <Link to={`/profile/${user.id}`}>Profile</Link>
              <button onClick={signOut}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/create" element={<CreateProject/>}/>
          <Route path="/project/:id" element={<ProjectDetail/>}/>
          <Route path="/profile/:id" element={<Profile/>}/>
        </Routes>
      </main>
    </div>
  )
}
