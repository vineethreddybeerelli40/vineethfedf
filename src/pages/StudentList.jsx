import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import SearchBar from '../components/SearchBar';
import StudentTable from '../components/StudentTable';
import StudentCard from '../components/StudentCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const StudentList = () => {
  const { students, loading, error, deleteStudent } = useStudents();
  
  // Search, filter, sorting, pagination states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('All');
  const [filterYear, setFilterYear] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  
  const itemsPerPage = 5;

  const handleDelete = (id, name) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`);
    if (confirmDelete) {
      deleteStudent(id);
      // Adjust pagination page if last element was deleted
      const totalFiltered = filteredStudents.length - 1;
      const maxPages = Math.ceil(totalFiltered / itemsPerPage) || 1;
      if (currentPage > maxPages) {
        setCurrentPage(maxPages);
      }
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  // 1. Filtering logic
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = filterCourse === 'All' || student.course === filterCourse;
    const matchesYear = filterYear === 'All' || student.year === filterYear;
    const matchesStatus = filterStatus === 'All' || student.status === filterStatus;
    
    return matchesSearch && matchesCourse && matchesYear && matchesStatus;
  });

  // 2. Sorting logic
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    switch (sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'cgpa-desc':
        return b.cgpa - a.cgpa;
      case 'cgpa-asc':
        return a.cgpa - b.cgpa;
      case 'date-desc':
        return new Date(b.enrollmentDate) - new Date(a.enrollmentDate);
      case 'date-asc':
        return new Date(a.enrollmentDate) - new Date(b.enrollmentDate);
      default:
        return 0;
    }
  });

  // 3. Pagination calculation
  const totalItems = sortedStudents.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = sortedStudents.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div id="student-list-page">
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Student Directory</h1>
          <p className="page-subtitle">Manage, view, and organize student records</p>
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

      {/* Filter and Search Bar */}
      <div style={{ marginBottom: '24px' }}>
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={(val) => { setSearchQuery(val); setCurrentPage(1); }}
          filterCourse={filterCourse}
          setFilterCourse={(val) => { setFilterCourse(val); setCurrentPage(1); }}
          filterYear={filterYear}
          setFilterYear={(val) => { setFilterYear(val); setCurrentPage(1); }}
          filterStatus={filterStatus}
          setFilterStatus={(val) => { setFilterStatus(val); setCurrentPage(1); }}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
      </div>

      {/* Render student database lists */}
      {paginatedStudents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📂</div>
          <h3>No students found</h3>
          <p>Try modifying your search queries, course selections, or status filters.</p>
          <button 
            className="btn btn-outline" 
            onClick={() => {
              setSearchQuery('');
              setFilterCourse('All');
              setFilterYear('All');
              setFilterStatus('All');
              setSortBy('name-asc');
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table View (Hidden on mobile via CSS) */}
          <div className="desktop-only">
            <StudentTable students={paginatedStudents} onDelete={handleDelete} />
          </div>

          {/* Mobile Grid View (Hidden on desktop via CSS) */}
          <div className="mobile-only">
            <div className="student-grid">
              {paginatedStudents.map(student => (
                <StudentCard 
                  key={student.id} 
                  student={student} 
                  onDelete={handleDelete} 
                />
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="pagination">
            <div className="pagination-info">
              Showing <span style={{ fontWeight: '600' }}>{totalItems > 0 ? startIndex + 1 : 0}</span> to{' '}
              <span style={{ fontWeight: '600' }}>{Math.min(startIndex + itemsPerPage, totalItems)}</span> of{' '}
              <span style={{ fontWeight: '600' }}>{totalItems}</span> students
            </div>
            
            <div className="pagination-buttons">
              <button
                className="btn btn-outline"
                style={{ padding: '6px 12px' }}
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 8px', fontSize: '0.875rem' }}>
                Page <span style={{ fontWeight: '600' }}>{currentPage}</span> of {totalPages}
              </div>

              <button
                className="btn btn-outline"
                style={{ padding: '6px 12px' }}
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StudentList;
