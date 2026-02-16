import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
// import { store } from '../../store';
import weatherReducer from "../../store/weatherSlice"
import WeatherDisplay from "../../components/WeatherDisplay";

describe('weather display snapshot testing', () => {
    it('matches snaphot with actual weather redux store', () => {
        const testStore = configureStore({
            reducer: { weather: weatherReducer },
            preloadedState: {
                weather: {
                    data: {
                        description: 'light rain',
                        tempMin: 14,
                        tempMax: 18,
                        humidity: 88,
                        city: 'Hyderabad'
                    },
                    loading: false,
                    error: null
                }
            }
        });
        const { asFragment } = render(
            <Provider store={testStore}>
                <WeatherDisplay />
            </Provider>
        );

        expect(asFragment()).toMatchSnapshot();
    });
})