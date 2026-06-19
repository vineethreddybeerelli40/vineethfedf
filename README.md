# ScholarFlow - Student Information Management System

ScholarFlow is a clean, modern, and highly responsive **Single Page Application (SPA)** front-end designed using **React (Vite)** and **Vanilla CSS**. It enables school administrators to manage student directory profiles, academic GPAs, status states, and contact information seamlessly.

## Key Features

- **Dashboard page (`/`)**: Displays key metrics (Total Student count, average GPA, active rates) and aggregates top-performing student details.
- **Student List page (`/students`)**: Displays student records in a structured table on desktop or responsive cards on mobile. Includes real-time search, filters for Class and Status, multiple sorting criteria, and pagination.
- **Student Details page (`/students/:id`)**: Comprehensive profile overview including GPA progress graphs, contact phone, residential address, age, and enrollment details.
- **Add Student page (`/students/add`)**: Registers a new student, using input form controls with full validation feedback.
- **Edit Student page (`/students/edit/:id`)**: Allows modifying and saving records for existing student profiles.
- **Mock DB Persistence**: Seeded with premium sample data and persists operations inside `localStorage`.

---

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18.x or above is recommended).

### Setup and Running Instructions

1. **Clone or Navigate to Project Directory:**
   ```bash
   cd student-management-app
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```
   *The application will boot up. Open the local address (usually `http://localhost:5173`) in your browser.*

4. **Production Build (Optional):**
   ```bash
   npm run build
   ```

---

## Technical Stack & Architecture

- **Build Tool**: [Vite](https://vite.dev/)
- **Core Library**: React 18+ (Functional Components with hooks like `useState`, `useEffect`, `useContext`)
- **Navigation & Routing**: React Router DOM (v6)
- **Styling**: Vanilla CSS utilizing custom design system tokens (variables, smooth hover micro-animations, glassmorphism cards, auto-dark mode responsive palettes).
- **Data Layer**: Custom Context API (`StudentContext`) with localStorage persistence.

---

## Directory Structure

```
student-management-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css (Global design system tokens & classes)
│   ├── context/
│   │   └── StudentContext.jsx (LocalStorage & CRUD logic)
│   ├── components/
│   │   ├── Navbar.jsx (Sidebar navigation wrapper)
│   │   ├── StudentTable.jsx (Desktop table grid view)
│   │   ├── StudentCard.jsx (Mobile grid card view)
│   │   ├── SearchBar.jsx (Searching, filtering & sorting parameters)
│   │   ├── FormInput.jsx (Reusable validation wrapper)
│   │   ├── Button.jsx (Variant primary/secondary buttons)
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   └── pages/
│       ├── Dashboard.jsx (KPI dashboard stats overview)
│       ├── StudentList.jsx (Filtered student listings)
│       ├── StudentDetails.jsx (Full student profile pages)
│       ├── AddStudent.jsx (Create student records)
│       └── EditStudent.jsx (Update student records)
```
