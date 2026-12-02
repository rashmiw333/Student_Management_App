
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTeachers,
  addTeacherAsync,
  deleteTeacherAsync,
} from "./teacherSlice";

import { toast } from "react-toastify";

export default function SchoolView() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const {
    teachers,
    status,
    operationStatus,
    error,
  } = useSelector((state) => state.teachers);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
  });

  // Fetch teachers
  useEffect(() => {
    dispatch(fetchTeachers());
  }, [dispatch]);

  // Student statistics
  const totalStudents = students.length;

  const averageAttendance = totalStudents
    ? (
        students.reduce(
          (total, student) =>
            total + Number(student.attendance || 0),
          0
        ) / totalStudents
      ).toFixed(2)
    : 0;

  const averageMarks = totalStudents
    ? (
        students.reduce(
          (total, student) =>
            total + Number(student.marks || 0),
          0
        ) / totalStudents
      ).toFixed(2)
    : 0;

  const topStudent =
    students.length > 0
      ? students.reduce((top, student) =>
          Number(student.marks || 0) >
          Number(top.marks || 0)
            ? student
            : top
        )
      : null;

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Add teacher
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(addTeacherAsync(formData)).unwrap();

      setFormData({
        name: "",
        email: "",
        subject: "",
      });

      toast.success("Teacher added successfully!");
    } catch (error) {
      toast.error(error || "Unable to add teacher.");
    }
  };

  // Delete teacher
  const handleDelete = (id) => {
    toast.info(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this teacher?</p>

          <button
            className="btn btn-danger btn-sm me-2"
            onClick={async () => {
              try {
                await dispatch(deleteTeacherAsync(id)).unwrap();
                toast.success("Teacher deleted successfully!");
              } catch (error) {
                toast.error(error || "Unable to delete teacher.");
              }

              closeToast();
            }}
          >
            Confirm
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={closeToast}
          >
            Cancel
          </button>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  return (
    <div className="school-view">
      <h1>School View</h1>

      {/* Student Statistics Table */}
      <h3>Student Statistics</h3>

      <div className="table-responsive">
        <table className="table table-bordered student-table">
          <tbody>
            <tr>
              <th>Total Students</th>
              <td>{totalStudents}</td>
            </tr>

            <tr>
              <th>Average Attendance</th>
              <td>{averageAttendance}</td>
            </tr>

            <tr>
              <th>Average Marks</th>
              <td>{averageMarks}</td>
            </tr>

            <tr>
              <th>Top Student</th>
              <td>{topStudent ? topStudent.name : "N/A"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <hr />

      {/* Teacher Information */}
      <h3>Teacher Information</h3>

      <p>Total Teachers: {teachers.length}</p>

      <h4 className="mt-4">Add Teacher</h4>

      <form onSubmit={handleSubmit} className="teacher-form">
        <input
          type="text"
          name="name"
          placeholder="Teacher Name"
          className="form-control mb-3"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          className="form-control mb-3"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="btn btn-primary"
          disabled={operationStatus === "loading"}
        >
          {operationStatus === "loading"
            ? "Adding..."
            : "Add Teacher"}
        </button>
      </form>

      {operationStatus === "error" && (
        <p className="text-danger mt-3">{error}</p>
      )}

      {/* Teacher List */}
      <h4 className="mt-5">Teacher List</h4>

      {status === "loading" && <p>Loading teachers...</p>}

      {status === "error" && (
        <p className="text-danger">{error}</p>
      )}

      {status === "success" && teachers.length === 0 && (
        <p>No teachers found.</p>
      )}

      {status === "success" && teachers.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered table-striped mt-3">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher._id}>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(teacher._id)}
                      disabled={operationStatus === "loading"}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
