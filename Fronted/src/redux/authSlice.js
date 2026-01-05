// redux/authSlice.js
import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    doctorinfo: null
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
    setDoctorInfo : (state, action) =>{
      state.doctorinfo = action.payload
    },
    LogoutDr: (state) =>{
      state.doctorinfo = null
    }
  }
});

export const { setUser, logout, setDoctorInfo, LogoutDr } = authSlice.actions;
export default authSlice.reducer;

