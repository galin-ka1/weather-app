import {apiKey} from "../utils/constants.jsx";

export const PUT_QUOTE = 'PUT_QUOTE';
export const SET_CITY = 'SET_CITY';

export const putQuote = (quote) => ({
    type: PUT_QUOTE,
    payload: quote
});

export const setCity = (city) => ({
    type: SET_CITY,
    payload: city
});

export const fetchQuote = (city) => {
    return (dispatch) => {
        dispatch(putQuote("Loading weather..."));

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("City not found");
                }
                return response.json();
            })
            .then((data) => {
                const weather = `
                    City: ${data.name},
                    Temp: ${data.main.temp}°C,
                    Pressure: ${data.main.pressure} гПа,
                    Humidity: ${data.main.humidity}%
                    Visibility: ${data.visibility} %
                     Clouds: ${data.clouds.all} %
                                         sunrise: ${data.sys.sunrise}
                    sunset: ${data.sys.sunset}`;


                dispatch(putQuote(weather));
            })
            .catch(() => {
                dispatch(putQuote("Failed to fetch weather."));
            })
    };
};