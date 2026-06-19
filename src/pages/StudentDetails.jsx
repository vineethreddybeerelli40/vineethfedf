import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudentById, deleteStudent, loading } = useStudents();

  if (loading) return <LoadingSpinner />;

  const student = getStudentById(id);

  if (!student) {
    return (
      <div style={{ padding: '40px 0' }}>
        <ErrorMessage message={`Student record with ID "${id}" could not be found in the system.`} />
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link to="/students" className="btn btn-primary">
            Return to Directory
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${student.name}'s profile? This cannot be undone.`);
    if (confirmDelete) {
      deleteStudent(student.id);
      navigate('/students');
    }
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div id="student-details-page">
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <Link to="/students" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.875rem', marginBottom: '8px' }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Directory
          </Link>
          <h1 className="page-title">Student Profile</h1>
        </div>
      </div>

      <div className="profile-layout">
        {/* Left Side: Avatar, Basic Metadata & Quick Actions */}
        <div className="card profile-card">
          <div
            className="avatar avatar-lg"
            style={{
              background: student.avatarColor || '#6366f1',
              color: '#ffffff',
              marginBottom: '16px'
            }}
          >
            {getInitials(student.name)}
          </div>

          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px', color: 'var(--text-primary)' }}>
            {student.name}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '16px' }}>
            {student.email}
          </p>

          <span className={`badge badge-${student.status}`} style={{ marginBottom: '24px', fontSize: '0.8125rem', padding: '6px 14px' }}>
            {student.status}
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
            <Link to={`/students/edit/${student.id}`} className="btn btn-primary" style={{ width: '100%' }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginRight: '4px' }}
              >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit Profile
            </Link>
            <button onClick={handleDelete} className="btn btn-outline" style={{ width: '100%', borderColor: 'var(--danger-color)', color: 'var(--danger-color)' }}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginRight: '4px' }}
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Remove Record
            </button>
          </div>
        </div>

        {/* Right Side: Profile Details Grid */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            Academic & Contact Details
          </h3>
          
          <div className="profile-details-grid">
            <div className="profile-detail-item">
              <span className="profile-detail-label">Course & Year</span>
              <span className="profile-detail-value">{student.course} - {student.year}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-label">Current CGPA</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="profile-detail-value" style={{ fontWeight: '700', color: 'var(--primary-color)' }}>
                  {student.cgpa.toFixed(2)}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/ 10.00</span>
              </div>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-label">Age</span>
              <span className="profile-detail-value">{student.age} years old</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-label">Contact Phone</span>
              <span className="profile-detail-value">{student.phone || 'N/A'}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-label">Enrollment Date</span>
              <span className="profile-detail-value">{student.enrollmentDate}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-label">System ID</span>
              <span className="profile-detail-value" style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{student.id}</span>
            </div>

            <div className="profile-detail-item" style={{ gridColumn: 'span 2' }}>
              <span className="profile-detail-label">Residential Address</span>
              <span className="profile-detail-value">{student.address || 'No address registered.'}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '8px' }}>
              <span className="profile-detail-label" style={{ marginBottom: '2px' }}>CGPA Rating Level</span>
              <div className="gpa-bar-wrapper" style={{ height: '10px' }}>
                <div 
                  className="gpa-bar" 
                  style={{ 
                    width: `${(student.cgpa / 10.0) * 100}%`,
                    backgroundColor: student.cgpa >= 8.5 ? 'var(--success-color)' : student.cgpa >= 6.5 ? 'var(--primary-color)' : 'var(--danger-color)'
                  }}
                ></div>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Academic Warning (&lt; 6.50)</span>
                <span style={{ fontWeight: '600' }}>
                  {student.cgpa >= 8.5 ? 'Excellent First Class' : student.cgpa >= 6.5 ? 'Good Academic Standing' : 'Needs Support / Warning'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
