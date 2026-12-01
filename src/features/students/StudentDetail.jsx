
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { deleteStudentAsync } from "./studentsSlice";

export default function StudentDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    students,
    status,
    operationStatus,
    error,
  } = useSelector((state) => state.students);

  const student = students.find((item) => item._id === id);

  const handleDelete = () => {
    toast.info(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this student?</p>

          <button
            className="btn btn-danger btn-sm me-2"
            onClick={async () => {
              try {
                await dispatch(deleteStudentAsync(id)).unwrap();

                closeToast();
                toast.success("Student deleted successfully!");

                navigate("/");
              } catch (error) {
                closeToast();
                toast.error(
                  error || "Unable to delete student."
                );
              }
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

  if (status === "loading" && !student) {
    return <p>Loading student details...</p>;
  }

  if (!student) {
    return <p>Student not found.</p>;
  }

  return (
    <div className="student-detail">
      <h1>Student Detail</h1>

      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>
      <p>Attendance: {student.attendance}</p>
      <p>Marks: {student.marks}</p>

      <div className="detail-actions">
        <Link
          to={`/students/${student._id}/edit`}
          className="btn edit-btn"
        >
          Edit Details
        </Link>

        <button
          onClick={handleDelete}
          className="btn btn-danger"
          disabled={operationStatus === "loading"}
        >
          {operationStatus === "loading" ? "Deleting..." : "Delete"}
        </button>
      </div>

      {operationStatus === "error" && (
        <p className="text-danger mt-3">{error}</p>
      )}
    </div>
  );
}
