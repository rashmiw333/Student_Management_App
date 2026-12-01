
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

      <div className="table-responsive">
        <table className="table table-bordered student-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>Student Name</th>
              <th>Age</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <tr key={student._id}>
                <td>{index + 1}</td>
                <td>
                  <Link to={`/students/${student._id}`}>
                    {student.name}
                  </Link>
                </td>
                <td>{student.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
