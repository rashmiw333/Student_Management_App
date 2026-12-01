
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getStudents = async () => {
  const response = await axios.get(`${API_URL}/students`);
  return response.data;
};

export const addStudent = async (newStudent) => {
  const response = await axios.post(`${API_URL}/students`, newStudent);
  return response.data;
};

export const updateStudent = async (id, updatedData) => {
  const response = await axios.put(
    `${API_URL}/students/${id}`,
    updatedData
  );
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_URL}/students/${id}`);
  return response.data;
};
