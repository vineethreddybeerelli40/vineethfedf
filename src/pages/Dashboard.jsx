import React from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Dashboard = () => {
  const { students, loading, error } = useStudents();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  // Calculate metrics
  const totalStudents = students.length;
  
  const avgCgpa = totalStudents > 0
    ? students.reduce((acc, curr) => acc + curr.cgpa, 0) / totalStudents
    : 0.00;

  const activeStudents = students.filter(s => s.status === 'active').length;
  const activeRate = totalStudents > 0
    ? (activeStudents / totalStudents) * 100
    : 0;

  const inactiveStudents = students.filter(s => s.status === 'inactive').length;
  const suspendedStudents = students.filter(s => s.status === 'suspended').length;

  // Top Performing Students (GPA >= 3.7)
  const topStudents = [...students]
    .sort((a, b) => b.cgpa - a.cgpa)
    .slice(0, 3);

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div id="dashboard-page">
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">School statistics and quick system metrics</p>
        </div>
        <Link to="/students/add" className="btn btn-primary">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginRight: '4px' }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Student
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="dashboard-grid" style={{ marginBottom: '32px' }}>
        <div className="card kpi-card">
          <div className="kpi-details">
            <h3>Total Students</h3>
            <div className="value">{totalStudents}</div>
          </div>
          <div className="kpi-icon primary">
            <svg
              width="24"
              height="24"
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
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-details">
            <h3>Average CGPA</h3>
            <div className="value">{avgCgpa.toFixed(2)}</div>
          </div>
          <div className="kpi-icon success">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
            </svg>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-details">
            <h3>Active Rate</h3>
            <div className="value">{activeRate.toFixed(0)}%</div>
          </div>
          <div className="kpi-icon warning">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-details">
            <h3>Inactive / Suspended</h3>
            <div className="value">{inactiveStudents + suspendedStudents}</div>
          </div>
          <div className="kpi-icon danger">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Dashboard Layout section */}
      <div className="dashboard-layout">
        {/* Left Side: Top Performing Students */}
        <div className="card">
          <div className="section-header">
            <h2 className="section-title">Top Performing Students</h2>
            <Link to="/students" style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary-color)', textDecoration: 'none' }}>
              View All Students →
            </Link>
          </div>
          
          {topStudents.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No student records available.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {topStudents.map((student) => (
                <div 
                  key={student.id} 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(99,102,241,0.01)'
                  }}
                >
                  <div className="profile-cell">
                    <div
                      className="avatar"
                      style={{
                        background: student.avatarColor || '#6366f1',
                        color: '#ffffff',
                      }}
                    >
                      {getInitials(student.name)}
                    </div>
                    <div className="profile-info">
                      <span className="profile-name">{student.name}</span>
                      <span className="profile-email">{student.course} - {student.year}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: '700', fontSize: '1rem', color: 'var(--success-color)' }}>
                        {student.cgpa.toFixed(2)}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CGPA Score</span>
                    </div>
                    <Link to={`/students/${student.id}`} className="action-btn" title="View Profile">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Status breakdown */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: '20px' }}>Status Distribution</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--success-color)' }}></span>
                    Active ({activeStudents})
                  </span>
                  <span style={{ fontWeight: '600' }}>{totalStudents > 0 ? ((activeStudents / totalStudents) * 100).toFixed(0) : 0}%</span>
                </div>
                <div className="gpa-bar-wrapper">
                  <div className="gpa-bar" style={{ width: `${totalStudents > 0 ? (activeStudents / totalStudents) * 100 : 0}%`, backgroundColor: 'var(--success-color)' }}></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--text-secondary)' }}></span>
                    Inactive ({inactiveStudents})
                  </span>
                  <span style={{ fontWeight: '600' }}>{totalStudents > 0 ? ((inactiveStudents / totalStudents) * 100).toFixed(0) : 0}%</span>
                </div>
                <div className="gpa-bar-wrapper">
                  <div className="gpa-bar" style={{ width: `${totalStudents > 0 ? (inactiveStudents / totalStudents) * 100 : 0}%`, backgroundColor: 'var(--text-secondary)' }}></div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--danger-color)' }}></span>
                    Suspended ({suspendedStudents})
                  </span>
                  <span style={{ fontWeight: '600' }}>{totalStudents > 0 ? ((suspendedStudents / totalStudents) * 100).toFixed(0) : 0}%</span>
                </div>
                <div className="gpa-bar-wrapper">
                  <div className="gpa-bar" style={{ width: `${totalStudents > 0 ? (suspendedStudents / totalStudents) * 100 : 0}%`, backgroundColor: 'var(--danger-color)' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '20px', display: 'flex', gap: '8px' }}>
            <Link to="/students" className="btn btn-outline" style={{ width: '100%' }}>
              Manage Directory
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
