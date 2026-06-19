import React from 'react';
import { Link } from 'react-router-dom';

const StudentCard = ({ student, onDelete }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="card student-card">
      <span className={`badge student-card-badge badge-${student.status}`}>
        {student.status}
      </span>

      <div className="student-card-header">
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
          <span className="profile-name" style={{ fontSize: '1.1rem' }}>{student.name}</span>
          <span className="profile-email">{student.email}</span>
        </div>
      </div>

      <div className="student-card-details">
        <div className="detail-row">
          <span className="detail-label">Course:</span>
          <span className="detail-value">{student.course} - {student.year}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">CGPA Score:</span>
          <span className="detail-value">{student.cgpa.toFixed(2)} / 10.00</span>
        </div>
        <div style={{ marginTop: '2px' }}>
          <div className="gpa-bar-wrapper">
            <div
              className="gpa-bar"
              style={{
                width: `${(student.cgpa / 10.0) * 100}%`,
                backgroundColor:
                  student.cgpa >= 8.5
                    ? 'var(--success-color)'
                    : student.cgpa >= 6.5
                    ? 'var(--primary-color)'
                    : 'var(--danger-color)',
              }}
            ></div>
          </div>
        </div>
        <div className="detail-row" style={{ marginTop: '4px' }}>
          <span className="detail-label">Enrolled:</span>
          <span className="detail-value">{student.enrollmentDate}</span>
        </div>
      </div>

      <div className="student-card-actions">
        <Link
          to={`/students/${student.id}`}
          className="btn btn-outline"
          style={{ flexGrow: 1, padding: '8px' }}
        >
          View
        </Link>
        <Link
          to={`/students/edit/${student.id}`}
          className="btn btn-secondary"
          style={{ padding: '8px 12px' }}
          title="Edit Profile"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </Link>
        <button
          onClick={() => onDelete(student.id, student.name)}
          className="btn btn-danger"
          style={{ padding: '8px 12px', backgroundColor: 'var(--danger-light)', borderColor: 'var(--danger-color)', color: 'var(--danger-color)' }}
          title="Delete Student"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
