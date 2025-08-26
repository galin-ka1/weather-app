import React, { useState } from 'react';
import Form from './Form.jsx';
import Weather from './Weather.jsx';

const Data = () => {
    const [weatherData, setWeatherData] = useState(null);

    return (
        <div>
            <Form onWeatherFetched={(data) => setWeatherData(data)} />
            {weatherData && <Weather weatherData={weatherData} />}
        </div>
    );
};

export default Data;

