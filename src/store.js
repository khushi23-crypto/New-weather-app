// src/components/store.js
import { configureStore } from '@reduxjs/toolkit';
import { weatherApi } from './api/weatherApi';
import favoritesReducer from './features/favoritesSlice';
import prefsReducer from './features/prefsSlice';

const store = configureStore({
  reducer: {
    [weatherApi.reducerPath]: weatherApi.reducer,
    favorites: favoritesReducer,
    prefs: prefsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(weatherApi.middleware),
});

export default store;  // ✅ add this line
