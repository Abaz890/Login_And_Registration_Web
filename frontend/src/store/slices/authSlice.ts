import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
  lastLogin: string | number | Date;
  _id: string;
  name: string;
  email: string;
  isVerified?: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isVerified: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isVerified: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isVerified = action.payload.isVerified || false; // optional
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isVerified = false;
    },
    setVerified: (state) => {
      state.isVerified = true;
    },
  },
});

export const { setCredentials, logout, setVerified } = authSlice.actions;
export default authSlice.reducer;
