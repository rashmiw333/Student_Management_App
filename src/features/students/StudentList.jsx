
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function StudentList() {
  const students = useSelector(
    (state) => state.students.students
  );

  if (!Array.isArray(students)) {
    return <p>Invalid student data received.</p>;
  }

  if (students.length === 0) {
    return <p>No students found.</p>;
  }

  return (
    <div className="student-list">
      <h2>Student List</h2>

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            <Link to={`/students/${student._id}`}>
              {student.name} (Age: {student.age})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
