import React, { createContext, useState, useEffect, useContext } from 'react';

const StudentContext = createContext();

const MOCK_STUDENTS = [
  {
    id: "stu_1",
    name: "Aria Thorne",
    email: "aria.thorne@academy.edu",
    age: 21,
    phone: "+1 (555) 102-3948",
    course: "B.Tech",
    year: "Year 4",
    cgpa: 9.15,
    enrollmentDate: "2022-09-05",
    status: "active",
    address: "742 Evergreen Terrace, Sector 4, Metro City",
    avatarColor: "linear-gradient(135deg, #ff6b6b, #ff8e53)"
  },
  {
    id: "stu_2",
    name: "Marcus Vance",
    email: "m.vance@academy.edu",
    age: 19,
    phone: "+1 (555) 203-4958",
    course: "B.Tech",
    year: "Year 2",
    cgpa: 8.52,
    enrollmentDate: "2024-09-02",
    status: "active",
    address: "109 Baker Street, Apt 4B, Riverdale",
    avatarColor: "linear-gradient(135deg, #4facfe, #00f2fe)"
  },
  {
    id: "stu_3",
    name: "Elena Rostova",
    email: "elena.r@academy.edu",
    age: 20,
    phone: "+1 (555) 304-5968",
    course: "BBA",
    year: "Year 3",
    cgpa: 9.85,
    enrollmentDate: "2023-09-05",
    status: "active",
    address: "455 Leningrad Ave, Saint Peters, Bay Area",
    avatarColor: "linear-gradient(135deg, #b180ff, #8241ff)"
  },
  {
    id: "stu_4",
    name: "Julian Kross",
    email: "jkross@academy.edu",
    age: 18,
    phone: "+1 (555) 405-6978",
    course: "B.Tech",
    year: "Year 1",
    cgpa: 6.85,
    enrollmentDate: "2025-09-10",
    status: "inactive",
    address: "88 Maple Drive, Crestview",
    avatarColor: "linear-gradient(135deg, #f857a6, #ff5858)"
  },
  {
    id: "stu_5",
    name: "Chloe Sterling",
    email: "chloe.s@academy.edu",
    age: 19,
    phone: "+1 (555) 506-7988",
    course: "BBA",
    year: "Year 2",
    cgpa: 8.92,
    enrollmentDate: "2024-09-02",
    status: "active",
    address: "12 Sunset Boulevard, West Hollywood",
    avatarColor: "linear-gradient(135deg, #11998e, #38ef7d)"
  },
  {
    id: "stu_6",
    name: "Dante Alighieri",
    email: "dante.a@academy.edu",
    age: 20,
    phone: "+1 (555) 607-8998",
    course: "B.Tech",
    year: "Year 3",
    cgpa: 7.42,
    enrollmentDate: "2023-09-05",
    status: "suspended",
    address: "33 Inferno Circle, Florence Heights",
    avatarColor: "linear-gradient(135deg, #f12711, #f5af19)"
  }
];

const GRADIENT_PALETTE = [
  "linear-gradient(135deg, #ff6b6b, #ff8e53)",
  "linear-gradient(135deg, #4facfe, #00f2fe)",
  "linear-gradient(135deg, #b180ff, #8241ff)",
  "linear-gradient(135deg, #f857a6, #ff5858)",
  "linear-gradient(135deg, #11998e, #38ef7d)",
  "linear-gradient(135deg, #f12711, #f5af19)",
  "linear-gradient(135deg, #3a7bd5, #3a6073)",
  "linear-gradient(135deg, #e100ff, #7f00ff)"
];

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize and load data (simulate fetching from api)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sms_students_v3');
      if (stored) {
        setStudents(JSON.parse(stored));
      } else {
        localStorage.setItem('sms_students_v3', JSON.stringify(MOCK_STUDENTS));
        setStudents(MOCK_STUDENTS);
      }
    } catch (err) {
      console.error("Failed to read from localStorage", err);
      setError("Failed to retrieve student information from database.");
    } finally {
      // Simulate slow response for visual aesthetics
      const timer = setTimeout(() => {
        setLoading(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, []);

  // Save changes helper
  const saveToLocalStorage = (updatedList) => {
    localStorage.setItem('sms_students_v3', JSON.stringify(updatedList));
    setStudents(updatedList);
  };

  // Add a new student
  const addStudent = (studentData) => {
    try {
      const randomColor = GRADIENT_PALETTE[Math.floor(Math.random() * GRADIENT_PALETTE.length)];
      const newStudent = {
        ...studentData,
        id: `stu_${Date.now()}`,
        avatarColor: randomColor,
        age: parseInt(studentData.age, 10),
        cgpa: parseFloat(studentData.cgpa)
      };
      const updated = [newStudent, ...students];
      saveToLocalStorage(updated);
      return { success: true, student: newStudent };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Update an existing student
  const updateStudent = (id, updatedData) => {
    try {
      const index = students.findIndex(s => s.id === id);
      if (index === -1) throw new Error("Student not found");
      
      const updatedList = [...students];
      updatedList[index] = {
        ...updatedList[index],
        ...updatedData,
        age: parseInt(updatedData.age, 10),
        cgpa: parseFloat(updatedData.cgpa)
      };
      
      saveToLocalStorage(updatedList);
      return { success: true, student: updatedList[index] };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Delete a student
  const deleteStudent = (id) => {
    try {
      const updated = students.filter(s => s.id !== id);
      saveToLocalStorage(updated);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Helper to fetch details by id
  const getStudentById = (id) => {
    return students.find(s => s.id === id);
  };

  return (
    <StudentContext.Provider value={{
      students,
      loading,
      error,
      addStudent,
      updateStudent,
      deleteStudent,
      getStudentById
    }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents must be used within a StudentProvider");
  }
  return context;
};
