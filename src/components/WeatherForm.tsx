import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store';
import { fetchWeatherInfo } from '../store/weatherSlice';

const WeatherForm = () => {
    const [query, setQuery] = useState('');
    const dispatch = useDispatch<AppDispatch>();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (query.trim()){
            dispatch(fetchWeatherInfo(query));
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input
                type='text'
                placeholder='City,Country (e.g. Milan,Italy)'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
                style={{ height: '27px', width: '200px'}}
            />
            <button type="submit">Get Weather</button>
        </form>
    )
}

export default WeatherForm;