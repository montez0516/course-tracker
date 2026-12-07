import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Assignments from './pages/Assignments';

import './App.css'
import './styles/Pages.css'
function App() {

  return (
    <>
      <div id="pages">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </div>
      <NavBar />
    </>
  )
}

export default App;
