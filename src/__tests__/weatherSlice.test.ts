import { describe, it, expect } from "vitest";
import weatherReducer, { fetchWeatherInfo } from '../store/weatherSlice';

describe('weatherReducer', () => {
  const initialState = { 
    data: null, 
    loading: false, 
    error: null 
  };

  it('should set loading indicator to true when fetchWeatherInfo method is pending', () => {
    const action = { type: fetchWeatherInfo.pending.type };
    const state = weatherReducer(initialState, action);
    
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('should store weather data when fetchWeatherInfo is fulfilled', () => {
    const mockPayload = { 
      description: 'clear sky', 
      tempMin: 20, 
      tempMax: 25, 
      humidity: 40, 
      city: 'Milan' 
    };
    
    const action = { 
      type: fetchWeatherInfo.fulfilled.type, 
      payload: mockPayload 
    };
    
    const state = weatherReducer(initialState, action);
    
    expect(state.loading).toBe(false);
    expect(state.data).toEqual(mockPayload);
  });
});