import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_KEY = process.env.REACT_APP_WEATHER_KEY; 

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.openweathermap.org/data/2.5/',
  }),
  endpoints: (builder) => ({
    getWeatherByCity: builder.query({
      query: (city) => `weather?q=${city}&appid=${API_KEY}&units=metric`,
    }),
    oneCall: builder.query({
      query: ({ lat, lon }) =>
        `onecall?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    }),
    geocode: builder.query({
      query: (city) =>
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`,
    }),
  }),
});

export const {
  useGetWeatherByCityQuery,
  useOneCallQuery,
  useGeocodeQuery,
} = weatherApi;
