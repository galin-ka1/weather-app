import React from 'react';

const Weather = ({ weatherData }) => {
    if (!weatherData) {
        return <p>No data about the weather</p>;
    }

    const {
        city,
        temp,
        pressure,
        humidity,
        visibility,
        clouds,
        sunrise,
        sunset
    } = weatherData;
/* format time for sunset & sunrise UNIX*/
    const formatTime = (timestamp) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div>
            <h2>Weather:</h2>
            <p>City: {city}</p>
            <p>Temperature: {temp} °C</p>
            <p>Pressure: {pressure} гПа</p>
            <p>Humidity: {humidity} %</p>
            <p>Visibility: {visibility} м</p>
            <p>Clouds: {clouds} %</p>
            <p>Sunrise: {formatTime(sunrise)}</p>
            <p>Sunset: {formatTime(sunset)}</p>
        </div>
    );
};

export default Weather;

