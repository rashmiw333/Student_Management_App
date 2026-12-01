
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
  addStudentAsync,
  updateStudentAsync,
} from "./studentsSlice";

export default function StudentForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const {
    students,
    addStatus,
    operationStatus,
    status,
  } = useSelector((state) => state.students);

  const student = students.find((item) => item._id === id);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    grade: "",
    gender: "Male",
    attendance: "",
    marks: "",
  });

  useEffect(() => {
    if (isEditing && student) {
      setFormData({
        name: student.name,
        age: student.age,
        grade: student.grade,
        gender: student.gender,
        attendance: student.attendance,
        marks: student.marks,
      });
    }
  }, [isEditing, student]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentData = {
      name: formData.name,
      age: Number(formData.age),
      grade: formData.grade,
      gender: formData.gender,
    };

    try {
      if (isEditing) {
        studentData.attendance = Number(formData.attendance);
        studentData.marks = Number(formData.marks);

        await dispatch(
          updateStudentAsync({
            id,
            updatedData: studentData,
          })
        ).unwrap();

        toast.success("Student updated successfully!");
        navigate(`/students/${id}`);
      } else {
        await dispatch(addStudentAsync(studentData)).unwrap();

        toast.success("Student added successfully!");
        navigate("/");
      }
    } catch (error) {
      toast.error(
        error || "Unable to save student. Please try again."
      );
    }
  };

  if (isEditing && status === "loading" && !student) {
    return <p>Loading student...</p>;
  }

  if (isEditing && status === "success" && !student) {
    return <p>Student not found.</p>;
  }

  const isSaving = isEditing
    ? operationStatus === "loading"
    : addStatus === "loading";

  return (
    <div>
      <h1 className="mb-4">
        {isEditing ? "Edit Student" : "Add Student"}
      </h1>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="form-control"
          value={formData.age}
          onChange={handleChange}
          min="1"
          required
        />

        <input
          type="text"
          name="grade"
          placeholder="Grade"
          className="form-control"
          value={formData.grade}
          onChange={handleChange}
          required
        />

        <div className="gender-options">
          <span>Gender:</span>

          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>

        {isEditing && (
          <>
            <input
              type="number"
              name="attendance"
              placeholder="Attendance"
              className="form-control"
              value={formData.attendance}
              onChange={handleChange}
              min="0"
              max="100"
              required
            />

            <input
              type="number"
              name="marks"
              placeholder="Marks"
              className="form-control"
              value={formData.marks}
              onChange={handleChange}
              min="0"
              required
            />
          </>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSaving}
        >
          {isSaving
            ? "Saving..."
            : isEditing
              ? "Update"
              : "Add"}
        </button>
      </form>
    </div>
  );
}
