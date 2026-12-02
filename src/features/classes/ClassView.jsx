
import { useState } from "react";
import { useSelector } from "react-redux";

export default function ClassView() {
  const { students, status, error } = useSelector(
    (state) => state.students
  );

  const [gender, setGender] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  if (status === "loading") {
    return <p>Loading students...</p>;
  }

  if (status === "error") {
    return <p className="text-danger">{error}</p>;
  }

  if (!Array.isArray(students) || students.length === 0) {
    return <p>No students found.</p>;
  }

  // Filter by gender
  const filteredStudents = students.filter((student) => {
    return gender === "All" || student.gender === gender;
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    return Number(a[sortBy] ?? 0) - Number(b[sortBy] ?? 0);
  });

  return (
    <div className="class-view">
      <h1>Class View</h1>

      <div className="filter-section">
        <label>
          Filter by Gender:{" "}
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </label>
      </div>

      <div className="sort-section">
        <label>
          Sort by:{" "}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="marks">Marks</option>
            <option value="attendance">Attendance</option>
          </select>
        </label>
      </div>

      {/* Student Table */}
      <div className="table-responsive mt-4">
        <table className="table table-bordered student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Gender</th>
              <th>Marks</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {sortedStudents.map((student, index) => (
              <tr key={student._id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.gender}</td>
                <td>{student.marks ?? "Unknown"}</td>
                <td>{student.attendance ?? "Unknown"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
