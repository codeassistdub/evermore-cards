import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import CreateBirthdayCard from './pages/CreateBirthdayCard.jsx'
import BirthdayCardLanding from './pages/BirthdayCardLanding.jsx'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Routes>
        <Route path="/" element={<BirthdayCardLanding />} />
        <Route path="/create-birthday-card" element={<CreateBirthdayCard />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
