import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import useTheme from './hooks/useTheme';
import PageHeader from './components/PageHeader';
import NavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Assignments from './pages/Assignments';

import './App.css'

function App() {
  const [page, setPage] = useState(window.location.href.split("/").pop() || "Dashboard");
  const [showForm, setShowForm] = useState(false);
  const {theme, toggleTheme} = useTheme();
  return (
    <>
      <div id="main">
        <PageHeader page={page} theme={theme} toggleTheme={toggleTheme} showForm={showForm} toggleForm={() => {setShowForm(!showForm)}}/>
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/courses" element={<Courses showForm={showForm} toggleShowForm={() => {setShowForm(!showForm)}}/>} />
          <Route path="/assignments" element={<Assignments showForm={showForm} toggleShowForm={() => {setShowForm(!showForm)}}/>} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </div>
      <NavBar onPageChange={(page) => {setShowForm(false); setPage(page);}}/>
    </>
  )
}

export default App;
