import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';

function App() {
  return (
    <StudentProvider>
      <Router>
        <div className="app-container">
          {/* Sidebar Navigation */}
          <Navbar />
          
          {/* Main Area */}
          <main className="main-content">
            <Routes>
              {/* Dashboard Route */}
              <Route path="/" element={<Dashboard />} />
              
              {/* Student Directory Routes */}
              <Route path="/students" element={<StudentList />} />
              <Route path="/students/add" element={<AddStudent />} />
              <Route path="/students/:id" element={<StudentDetails />} />
              <Route path="/students/edit/:id" element={<EditStudent />} />
              
              {/* Fallback Catch-All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </StudentProvider>
  );
}

export default App;
