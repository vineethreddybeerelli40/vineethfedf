import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">S</div>
          <span>ScholarFlow</span>
        </div>
      </div>
      
      <ul className="sidebar-menu">
        <li className="sidebar-item">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'active' : ''}
            end
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="9" />
              <rect x="14" y="3" width="7" height="5" />
              <rect x="14" y="12" width="7" height="9" />
              <rect x="3" y="16" width="7" height="5" />
            </svg>
            Dashboard
          </NavLink>
        </li>
        <li className="sidebar-item">
          <NavLink 
            to="/students" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Students
          </NavLink>
        </li>
        <li className="sidebar-item">
          <NavLink 
            to="/students/add" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="11" x2="19" y2="17" />
              <line x1="16" y1="14" x2="22" y2="14" />
            </svg>
            Add Student
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        <p>© 2026 ScholarFlow App</p>
        <p>Version 1.0.0 (SPA)</p>
      </div>
    </aside>
  );
};

export default Navbar;
