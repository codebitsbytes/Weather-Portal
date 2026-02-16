import { useSelector } from 'react-redux';
import { RootState } from '../store';

const WeatherDisplay = () => {
    const { data, loading, error } = useSelector((state: RootState) => state.weather);

    if (loading) return <p>Loading...</p>
    if (error) return <p style={{ color: 'red' }}> Error: {error}</p>
    if (!data) return null;

    return (
        <div className='weather-info' >
            <h3>Current Weather in {data.city}</h3>
            <p><strong>Description:</strong> {data.description}</p>
            <p><strong>Min Temp:</strong> {data.tempMin} celcius </p>
            <p><strong>Max Temp:</strong> {data.tempMax} celcius</p>
            <p><strong>Humidity:</strong> {data.humidity}%</p>
        </div>
    )
}

export default WeatherDisplay;