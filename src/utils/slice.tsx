import { createSlice } from "@reduxjs/toolkit";

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string; 
}

const userslice = createSlice({
  name: "user",
  initialState: null as User | null,
  reducers: {
    adduser: (state,action) => {
      state
      return action.payload;
    },
    removeuser: () => null,
  },
});
export const { adduser, removeuser } = userslice.actions;
export default userslice.reducer;