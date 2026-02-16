import './App.css'
import WeatherDisplay from './components/WeatherDisplay';
import WeatherForm from './components/WeatherForm';

function App() {

  return (
    <>
      <div style={{ padding: '2rem' }}>
        <h1>Weather Portal</h1>
        <WeatherForm />
        <hr />
        <WeatherDisplay />
      </div>
    </>
  )
}

export default App
