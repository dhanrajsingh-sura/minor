import React from 'react'
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom'
import './index.css'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'

const StudentDashboardPage = () => <StudentDashboard />
const CareerRoadmapPage = () => <div>Career Roadmap</div>
import SkillGap from './pages/SkillGap'

const SkillGapPage = () => <SkillGap />
const PortfolioPage = () => <div>Portfolio</div>

import AdminDashboard from './pages/AdminDashboard'

const AdminDashboardPage = () => <AdminDashboard />

/* Simple grouping components (placeholders for protected route logic) */
const StudentGroup = () => {
  // In a real app you'd check auth/role here and redirect if unauthorized
  return <Outlet />
}

const AdminGroup = () => {
  // In a real app you'd check admin auth/role here and redirect if unauthorized
  return <Outlet />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

        {/* Student protected group at root "/" */}
        <Route path="/" element={<StudentGroup />}>
          {/* Optionally redirect index of "/" to /dashboard */}
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboardPage />} />
          <Route path="roadmap" element={<CareerRoadmapPage />} />
          <Route path="skill-gap" element={<SkillGapPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
        </Route>

        {/* Admin protected group */}
        <Route path="/admin" element={<AdminGroup />}>
          <Route path="dashboard" element={<AdminDashboardPage />} />
          {/* you can add more admin routes here */}
        </Route>

        {/* Catch-all: optional - redirect unknown routes to /login or / */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
