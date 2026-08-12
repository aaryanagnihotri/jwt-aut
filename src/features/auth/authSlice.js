// src/features/auth/authSlice.js
//
// Redux slice for authentication state. The JWT and user object are
// persisted in localStorage so a page refresh doesn't log the user out.

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as authService from "../../api/authService";

const storedToken = localStorage.getItem("jwt_token");
const storedUser = localStorage.getItem("jwt_user");

const initialState = {
  token: storedToken || null,
  user: storedUser ? JSON.parse(storedUser) : null,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const { token, user } = await authService.login(username, password);
      localStorage.setItem("jwt_token", token);
      localStorage.setItem("jwt_user", JSON.stringify(user));
      return { token, user };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ username, password, name }, { rejectWithValue }) => {
    try {
      await authService.register(username, password, name);
      return true;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
      localStorage.removeItem("jwt_token");
      localStorage.removeItem("jwt_user");
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
      })
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.status = "idle";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Registration failed";
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export const selectAuth = (state) => state.auth;
export default authSlice.reducer;
