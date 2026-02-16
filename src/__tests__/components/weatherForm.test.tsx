import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Provider } from 'react-redux';
import { store } from "../../store";
import WeatherForm from "../../components/WeatherForm";

describe('weather input logic testing', () => {
    it('should update input value when the user types', () => {
        render(
            <Provider store={store}>
                <WeatherForm />
            </Provider>
        )

        const input = screen.getByPlaceholderText(/city,country/i) as HTMLInputElement;
        fireEvent.change(input, { target: { value: 'Milan,Italy' } });
        expect(input.value).toBe('Milan,Italy');
    })
});
