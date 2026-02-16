import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from "../helpers/constants";
import { WeatherState } from "../types/weather";

const initialState: WeatherState = {
    data: null,
    loading: false,
    error: null
}

export const fetchWeatherInfo = createAsyncThunk(
    'weather/getWeather',
    async (query: string, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${OPEN_WEATHER_BASE_URL}?q=${query}&appid=${OPEN_WEATHER_API_KEY}&units=metric`);
            return {
                description: response.data.weather[0].description,
                tempMin: response.data.main.temp_min,
                tempMax: response.data.main.temp_max,
                humidity: response.data.main.humidity,
                city: response.data.name
            };
        }
        catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch weather info');
        }
    }
);

const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers:  {  },
    extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherInfo.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchWeatherInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload as any;
      })
      .addCase(fetchWeatherInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export default weatherSlice.reducer;