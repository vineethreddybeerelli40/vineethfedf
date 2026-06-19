import React from 'react';
import { Link } from 'react-router-dom';

const StudentTable = ({ students, onDelete }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="table-responsive">
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course & Year</th>
            <th>CGPA</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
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
                    <span className="profile-email">{student.email}</span>
                  </div>
                </div>
              </td>
              <td>
                <span className="detail-value">{student.course} - {student.year}</span>
              </td>
              <td>
                <div style={{ minWidth: '120px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px' }}>
                    <span style={{ fontWeight: '600' }}>{student.cgpa.toFixed(2)}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>/ 10.0</span>
                  </div>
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
              </td>
              <td>
                <span className={`badge badge-${student.status}`}>
                  {student.status}
                </span>
              </td>
              <td>
                <div className="actions-cell" style={{ justifyContent: 'flex-end' }}>
                  <Link
                    to={`/students/${student.id}`}
                    className="action-btn"
                    title="View Profile"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </Link>
                  
                  <Link
                    to={`/students/edit/${student.id}`}
                    className="action-btn"
                    title="Edit Profile"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </Link>
                  
                  <button
                    onClick={() => onDelete(student.id, student.name)}
                    className="action-btn action-btn-danger"
                    title="Delete Student"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
