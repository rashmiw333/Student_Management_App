
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import StudentList from "./StudentList";

export default function StudentView() {
  const { status, error } = useSelector(
    (state) => state.students
  );

  return (
    <div className="student-view">

      {/* Section 1: Student Header */}
      <div className="student-header">
        <h1>Student View</h1>

        <Link to="/students/add" className="btn add-student-btn">
          Add student
        </Link>
      </div>

      {/* Section 2: Student List */}
      <div className="student-list-section">
        {status === "loading" && (
          <p>Loading students...</p>
        )}

        {status === "error" && (
          <p className="text-danger">{error}</p>
        )}

        {status === "success" && <StudentList />}
      </div>

    </div>
  );
}
