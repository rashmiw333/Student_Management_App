
import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "../features/students/studentsSlice";
import teachersReducer from "../features/school/teacherSlice";

const store = configureStore({
  reducer: {
    students: studentsReducer,
    teachers: teachersReducer,
  },
});

export default store;
