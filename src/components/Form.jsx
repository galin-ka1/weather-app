import React, { useState } from 'react';
import { apiKey } from "../utils/constants.jsx";

const Form = ({ onWeatherFetched }) => {
    const [city, setCity] = useState('');
    const [error, setError] = useState(null);

    const handleFetchWeather = () => {
        if (!city) {
            setError("Enter city");
            return;
        }
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("City doesn't found");
                }
                return response.json();
            })
            .then(data => {
                const weather = {
                    temp: data.main.temp,
                    pressure: data.main.pressure,
                    humidity: data.main.humidity,
                    visibility: data.visibility,
                    clouds: data.clouds.all,
                    sunrise: data.sys.sunrise,
                    sunset: data.sys.sunset,
                };

                onWeatherFetched(weather); // передаём в родителя
                setError(null); // сбрасываем ошибку
            })
            .catch(err => {
                setError(err.message);
            });
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Enther the city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={handleFetchWeather}>Weather button</button>

            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default Form;
