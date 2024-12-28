import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  error: null,
  complaints: [],
};

const helpSlice = createSlice({
  name: "help",
  initialState,
  reducers: {
    sendHelpRequestStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    sendHelpRequestSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    sendHelpRequestFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchUserComplaintsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchUserComplaintsSuccess: (state, action) => {
      state.loading = false;
      state.error = null;
      state.complaints = action.payload; // Update the complaints array
    },
    fetchUserComplaintsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  sendHelpRequestStart,
  sendHelpRequestSuccess,
  sendHelpRequestFailure,
  fetchUserComplaintsFailure,
  fetchUserComplaintsSuccess,
  fetchUserComplaintsStart,
} = helpSlice.actions;

export default helpSlice.reducer;
