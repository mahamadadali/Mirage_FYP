import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  error: null,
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
  },
});

export const {
  sendHelpRequestStart,
  sendHelpRequestSuccess,
  sendHelpRequestFailure,
} = helpSlice.actions;

export default helpSlice.reducer;
