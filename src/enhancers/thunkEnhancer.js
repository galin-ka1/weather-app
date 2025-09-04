import { apiKey } from "../utils/constants.jsx";
export const PUT_WEATHER = 'PUT_WEATHER';

export const putWeather = weather => ({
    type: PUT_WEATHER,
    payload: weather
});

export const fetchWeather = (city) => {
    return dispatch => {

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("City not found");
                }
                return response.json();
            })
            .then(data => {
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
                dispatch(putWeather(weather));
            })
            .catch(() => dispatch(putWeather(null)));
    }
};

export class thunkEnhancer {
}