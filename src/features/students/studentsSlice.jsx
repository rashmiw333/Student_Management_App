
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./studentsApi";

// Fetch students
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, thunkAPI) => {
    try {
      return await getStudents();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Add student
export const addStudentAsync = createAsyncThunk(
  "students/addStudent",
  async (newStudent, thunkAPI) => {
    try {
      return await addStudent(newStudent);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Update student
export const updateStudentAsync = createAsyncThunk(
  "students/updateStudent",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      return await updateStudent(id, updatedData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Delete student
export const deleteStudentAsync = createAsyncThunk(
  "students/deleteStudent",
  async (id, thunkAPI) => {
    try {
      await deleteStudent(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const studentsSlice = createSlice({
  name: "students",

  initialState: {
    students: [],
    status: "idle",
    addStatus: "idle",
    operationStatus: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch students
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "success";
        state.students = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || action.error.message;
      })

      // Add student
      .addCase(addStudentAsync.pending, (state) => {
        state.addStatus = "loading";
        state.error = null;
      })
      .addCase(addStudentAsync.fulfilled, (state, action) => {
        state.addStatus = "success";
        state.students.push(action.payload);
      })
      .addCase(addStudentAsync.rejected, (state, action) => {
        state.addStatus = "error";
        state.error = action.payload || action.error.message;
      })

      // Update student
      .addCase(updateStudentAsync.pending, (state) => {
        state.operationStatus = "loading";
        state.error = null;
      })
      .addCase(updateStudentAsync.fulfilled, (state, action) => {
        state.operationStatus = "success";

        const index = state.students.findIndex(
          (student) => student._id === action.payload._id
        );

        if (index !== -1) {
          state.students[index] = action.payload;
        }
      })
      .addCase(updateStudentAsync.rejected, (state, action) => {
        state.operationStatus = "error";
        state.error = action.payload || action.error.message;
      })

      // Delete student
      .addCase(deleteStudentAsync.pending, (state) => {
        state.operationStatus = "loading";
        state.error = null;
      })
      .addCase(deleteStudentAsync.fulfilled, (state, action) => {
        state.operationStatus = "success";

        state.students = state.students.filter(
          (student) => student._id !== action.payload
        );
      })
      .addCase(deleteStudentAsync.rejected, (state, action) => {
        state.operationStatus = "error";
        state.error = action.payload || action.error.message;
      });
  },
});

export default studentsSlice.reducer;
