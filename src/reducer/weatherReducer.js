import {PUT_QUOTE} from "../actions/quoteAction.js";


const initialState = {
    weatherData: null,
    quote: "Please enter the city",
    city:" "
};

export const weatherReducer = (state = initialState, action) => {
    switch(action.type) {
        case PUT_QUOTE:
            return { ...state, weatherData: action.payload };
        default:
            return state;
    }
};
