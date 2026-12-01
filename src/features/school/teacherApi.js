
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getTeachers = async () => {
  const response = await axios.get(`${API_URL}/teachers`);
  return response.data;
};

export const addTeacher = async (teacherData) => {
  const response = await axios.post(
    `${API_URL}/teachers`,
    teacherData
  );
  return response.data;
};

export const updateTeacher = async (id, updatedData) => {
  const response = await axios.put(
    `${API_URL}/teachers/${id}`,
    updatedData
  );
  return response.data;
};

export const deleteTeacher = async (id) => {
  const response = await axios.delete(`${API_URL}/teachers/${id}`);
  return response.data;
};
