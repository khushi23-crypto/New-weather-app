import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [],
  reducers: {
    addFavorite: (state, action) => {
      if (!state.find((c) => c.name === action.payload.name)) {
        state.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      return state.filter((c) => c.name !== action.payload.name);
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
