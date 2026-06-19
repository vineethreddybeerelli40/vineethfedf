import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const EditStudent = () => {
  const id = useParams().id;
  const navigate = useNavigate();
  const { getStudentById, updateStudent, loading } = useStudents();

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: '',
    course: 'B.Tech',
    year: 'Year 1',
    cgpa: '',
    status: 'active',
    address: '',
    enrollmentDate: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Prepopulate form when data is loaded
  useEffect(() => {
    if (!loading) {
      const student = getStudentById(id);
      if (student) {
        setFormData({
          name: student.name,
          email: student.email,
          age: String(student.age),
          phone: student.phone,
          course: student.course || 'B.Tech',
          year: student.year || 'Year 1',
          cgpa: String(student.cgpa),
          status: student.status,
          address: student.address || '',
          enrollmentDate: student.enrollmentDate
        });
        setIsLoaded(true);
      }
    }
  }, [id, getStudentById, loading]);

  if (loading) return <LoadingSpinner />;

  const studentExists = getStudentById(id);
  if (!studentExists) {
    return (
      <div style={{ padding: '40px 0' }}>
        <ErrorMessage message={`Student with ID "${id}" could not be found to update.`} />
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link to="/students" className="btn btn-primary">
            Return to Directory
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      // Dynamically cap years if user selects BBA and current year is Year 4
      if (name === 'course' && value === 'BBA' && prev.year === 'Year 4') {
        updated.year = 'Year 3';
      }
      return updated;
    });
    
    // Clear validation error when editing field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    // Age validation
    const ageNum = parseInt(formData.age, 10);
    if (!formData.age) {
      newErrors.age = 'Age is required.';
    } else if (isNaN(ageNum) || ageNum < 5 || ageNum > 99) {
      newErrors.age = 'Please enter a valid age (5 - 99).';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    }

    // CGPA validation
    const cgpaNum = parseFloat(formData.cgpa);
    if (formData.cgpa === '') {
      newErrors.cgpa = 'CGPA score is required.';
    } else if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
      newErrors.cgpa = 'CGPA must be a number between 0.00 and 10.00.';
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Residential address is required.';
    }

    // Enrollment Date
    if (!formData.enrollmentDate) {
      newErrors.enrollmentDate = 'Enrollment date is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate loading for saving changes
    setTimeout(() => {
      const res = updateStudent(id, formData);
      setIsSubmitting(false);
      
      if (res.success) {
        navigate(`/students/${id}`);
      } else {
        setErrors({ submit: res.error || 'Failed to update student profile.' });
      }
    }, 500);
  };

  const getYearOptions = () => {
    if (formData.course === 'BBA') {
      return [
        { value: 'Year 1', label: 'Year 1' },
        { value: 'Year 2', label: 'Year 2' },
        { value: 'Year 3', label: 'Year 3' }
      ];
    }
    // Default B.Tech
    return [
      { value: 'Year 1', label: 'Year 1' },
      { value: 'Year 2', label: 'Year 2' },
      { value: 'Year 3', label: 'Year 3' },
      { value: 'Year 4', label: 'Year 4' }
    ];
  };

  return (
    <div id="edit-student-page">
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div>
          <Link to={`/students/${id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.875rem', marginBottom: '8px' }}>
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
            Cancel and Return
          </Link>
          <h1 className="page-title">Edit Student Profile</h1>
          <p className="page-subtitle">Update record details for {formData.name || 'Student'}</p>
        </div>
      </div>

      <div className="card form-card">
        {errors.submit && (
          <div style={{ marginBottom: '16px', color: 'var(--danger-color)', backgroundColor: 'var(--danger-light)', padding: '12px', borderRadius: 'var(--radius-md)', fontWeight: '500', fontSize: '0.875rem' }}>
            {errors.submit}
          </div>
        )}

        {!isLoaded ? (
          <LoadingSpinner />
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group full-width">
                <FormInput
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="e.g. John Doe"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group full-width">
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="john.doe@example.com"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <FormInput
                label="Age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                error={errors.age}
                placeholder="e.g. 17"
                required
                disabled={isSubmitting}
              />

              <FormInput
                label="Phone Number"
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+1 (555) 000-0000"
                required
                disabled={isSubmitting}
              />

              <FormInput
                label="Course / Program"
                name="course"
                type="select"
                value={formData.course}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                options={[
                  { value: 'B.Tech', label: 'B.Tech' },
                  { value: 'BBA', label: 'BBA' }
                ]}
              />

              <FormInput
                label="Academic Year"
                name="year"
                type="select"
                value={formData.year}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                options={getYearOptions()}
              />

              <FormInput
                label="CGPA Score (0.00 - 10.00)"
                name="cgpa"
                type="number"
                value={formData.cgpa}
                onChange={handleChange}
                error={errors.cgpa}
                placeholder="e.g. 9.15"
                required
                disabled={isSubmitting}
              />

              <FormInput
                label="Status"
                name="status"
                type="select"
                value={formData.status}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                  { value: 'suspended', label: 'Suspended' }
                ]}
              />

              <FormInput
                label="Enrollment Date"
                name="enrollmentDate"
                type="date"
                value={formData.enrollmentDate}
                onChange={handleChange}
                error={errors.enrollmentDate}
                required
                disabled={isSubmitting}
              />

              <div className="form-group full-width">
                <FormInput
                  label="Residential Address"
                  name="address"
                  type="textarea"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                  placeholder="Enter complete street name, city, and zip..."
                  required
                  disabled={isSubmitting}
                  rows={2}
                />
              </div>
            </div>

            <div className="form-actions">
              <Link to={`/students/${id}`} className="btn btn-secondary" disabled={isSubmitting}>
                Cancel
              </Link>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditStudent;
