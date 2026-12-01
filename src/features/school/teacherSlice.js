
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher,
} from "./teacherApi";

// Fetch teachers
export const fetchTeachers = createAsyncThunk(
  "teachers/fetchTeachers",
  async (_, thunkAPI) => {
    try {
      return await getTeachers();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Add teacher
export const addTeacherAsync = createAsyncThunk(
  "teachers/addTeacher",
  async (teacherData, thunkAPI) => {
    try {
      return await addTeacher(teacherData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Update teacher
export const updateTeacherAsync = createAsyncThunk(
  "teachers/updateTeacher",
  async ({ id, updatedData }, thunkAPI) => {
    try {
      return await updateTeacher(id, updatedData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

// Delete teacher
export const deleteTeacherAsync = createAsyncThunk(
  "teachers/deleteTeacher",
  async (id, thunkAPI) => {
    try {
      await deleteTeacher(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const teacherSlice = createSlice({
  name: "teachers",

  initialState: {
    teachers: [],
    status: "idle",
    operationStatus: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Fetch teachers
      .addCase(fetchTeachers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.status = "success";
        state.teachers = action.payload;
      })
      .addCase(fetchTeachers.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || action.error.message;
      })

      // Add teacher
      .addCase(addTeacherAsync.pending, (state) => {
        state.operationStatus = "loading";
        state.error = null;
      })
      .addCase(addTeacherAsync.fulfilled, (state, action) => {
        state.operationStatus = "success";
        state.teachers.push(action.payload);
      })
      .addCase(addTeacherAsync.rejected, (state, action) => {
        state.operationStatus = "error";
        state.error = action.payload || action.error.message;
      })

      // Update teacher
      .addCase(updateTeacherAsync.pending, (state) => {
        state.operationStatus = "loading";
        state.error = null;
      })
      .addCase(updateTeacherAsync.fulfilled, (state, action) => {
        state.operationStatus = "success";

        const index = state.teachers.findIndex(
          (teacher) => teacher._id === action.payload._id
        );

        if (index !== -1) {
          state.teachers[index] = action.payload;
        }
      })
      .addCase(updateTeacherAsync.rejected, (state, action) => {
        state.operationStatus = "error";
        state.error = action.payload || action.error.message;
      })

      // Delete teacher
      .addCase(deleteTeacherAsync.pending, (state) => {
        state.operationStatus = "loading";
        state.error = null;
      })
      .addCase(deleteTeacherAsync.fulfilled, (state, action) => {
        state.operationStatus = "success";
        state.teachers = state.teachers.filter(
          (teacher) => teacher._id !== action.payload
        );
      })
      .addCase(deleteTeacherAsync.rejected, (state, action) => {
        state.operationStatus = "error";
        state.error = action.payload || action.error.message;
      });
  },
});

export default teacherSlice.reducer;
