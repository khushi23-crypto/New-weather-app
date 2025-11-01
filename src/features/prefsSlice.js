import { createSlice } from '@reduxjs/toolkit';

const prefsSlice = createSlice({
  name: 'prefs',
  initialState: { unit: 'metric' },
  reducers: {
    toggleUnit: (state) => {
      state.unit = state.unit === 'metric' ? 'imperial' : 'metric';
    },
  },
});

export const { toggleUnit } = prefsSlice.actions;
export default prefsSlice.reducer;
