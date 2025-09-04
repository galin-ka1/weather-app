import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { apiKey } from "../utils/constants.jsx";
import {setCity} from "../actions/quoteAction.js";

const Form = ({ onWeatherFetched }) => {

    const city = useSelector(state => state.city);
      const dispatch = useDispatch();

    const [error, setError] = useState(null);

    const handleFetchWeather = async () => {
        if (!city) {
            setError("Enter city");
            return;
        }

        // Получаем данные из localStorage под ключом 'weather'
        const weatherInfo = localStorage.getItem('weather');

        if (weatherInfo) {
            const parsedInfo = JSON.parse(weatherInfo);

            // Проверяем, что данные для нужного города и не старше 2 минут
            if (
                parsedInfo.payload.city.toLowerCase() === city.toLowerCase() &&
                (Date.now() - parsedInfo.time) < 2 * 60 * 1000
            ) {
                // Используем кэш
                onWeatherFetched(parsedInfo.payload);
                setError(null);
                return;
            }
        }

        // Если кэша нет или он устарел — делаем запрос
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
            );

            if (!response.ok) {
                throw new Error("City doesn't found");
            }

            const data = await response.json();

            const weather = {
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure,
                humidity: data.main.humidity,
                visibility: data.visibility,
                clouds: data.clouds.all,
                sunrise: data.sys.sunrise,
                sunset: data.sys.sunset,
            };

            // Сохраняем в localStorage с ключом 'weather'
            localStorage.setItem(
                'weather',
                JSON.stringify({ payload: weather, time: Date.now() })
            );

            onWeatherFetched(weather);
            setError(null);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Enter the city"
                value={city}
                onChange={(e) => dispatch(setCity(e.target.value))}
            />
            <button onClick={handleFetchWeather}>Submit</button>

            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default Form;


