import React from 'react';

const SearchBar = ({
  searchQuery,
  setSearchQuery,
  filterCourse,
  setFilterCourse,
  filterYear,
  setFilterYear,
  filterStatus,
  setFilterStatus,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="filter-bar">
      <div className="search-wrapper">
        <svg
          className="search-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search students by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <select
        className="filter-select"
        value={filterCourse}
        onChange={(e) => setFilterCourse(e.target.value)}
        aria-label="Filter by Course"
      >
        <option value="All">All Courses</option>
        <option value="B.Tech">B.Tech</option>
        <option value="BBA">BBA</option>
      </select>

      <select
        className="filter-select"
        value={filterYear}
        onChange={(e) => setFilterYear(e.target.value)}
        aria-label="Filter by Year"
      >
        <option value="All">All Years</option>
        <option value="Year 1">Year 1</option>
        <option value="Year 2">Year 2</option>
        <option value="Year 3">Year 3</option>
        <option value="Year 4">Year 4</option>
      </select>

      <select
        className="filter-select"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
        aria-label="Filter by Status"
      >
        <option value="All">All Statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="suspended">Suspended</option>
      </select>

      <select
        className="filter-select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        aria-label="Sort by"
      >
        <option value="name-asc">Name (A - Z)</option>
        <option value="name-desc">Name (Z - A)</option>
        <option value="cgpa-desc">CGPA (Highest)</option>
        <option value="cgpa-asc">CGPA (Lowest)</option>
        <option value="date-desc">Newest Enrolled</option>
        <option value="date-asc">Oldest Enrolled</option>
      </select>
    </div>
  );
};

export default SearchBar;
