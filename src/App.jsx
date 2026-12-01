
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { useDispatch } from "react-redux";
import { fetchStudents } from "./features/students/studentsSlice";

import StudentView from "./features/students/StudentView"
import StudentForm from "./features/students/StudentForm";
import StudentDetail from "./features/students/StudentDetail";
import ClassView from "./features/classes/ClassView";
import SchoolView from "./features/school/SchoolView";
import { ToastContainer } from "react-toastify";

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  return (
    <>
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Student Management System
          </Link>

          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">
              Students
            </Link>

            <Link className="nav-link" to="/classes">
              Classes
            </Link>

            <Link className="nav-link" to="/school">
              School
            </Link>
          </div>
        </div>
      </nav>

      {/* Application Routes */}
      <div className="container mt-4">
        <Routes>
          {/* Student List */}
          <Route
            path="/"
            element={<StudentView />}
          />

          {/* Add Student */}
          <Route
            path="/students/add"
            element={<StudentForm />}
          />

          {/* Student Details */}
          <Route
            path="/students/:id"
            element={<StudentDetail />}
          />

          {/* Edit Student */}
          <Route
            path="/students/:id/edit"
            element={<StudentForm />}
          />

          {/* Class View */}
          <Route path="/classes" element={<ClassView />} />

          {/* School View*/}
          <Route path="/school" element={<SchoolView />} />

        </Routes>

      <ToastContainer
       position="top-right"
       autoClose={3000}
       theme="colored"
      />
      </div>
    </>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
