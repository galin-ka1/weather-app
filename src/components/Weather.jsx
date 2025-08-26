import React from 'react';

const Weather = ({ weatherData }) => {
    if (!weatherData) {
        return <p>No data about the weather</p>;
    }

    const { temp, pressure, humidity , visibility, clouds , sunrise,sunset} = weatherData;

    return (
        <div>
            <h2>Weather:</h2>
            <p>Temperature: {temp} °C</p>
            <p>Pressure: {pressure} гПа</p>
            <p>Humidity: {humidity} %</p>
            <p>Visibility: {visibility} м</p>
            <p>Clouds: {clouds} %</p>
            <p>Sunrise: {sunrise}</p>
            <p>Sunset: {sunset}</p>
        </div>
    );
};

export default Weather;
