import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { weatherReducer } from '../reducer/weatherReducer.js';
import { loggerEnhancer } from '../enhancers/loggerEnhancer.js';
import {thunk} from "redux-thunk";

const initialStore = {
    quote: "Please enter the city below"
};

export const store = createStore(
    weatherReducer,
    initialStore,
    applyMiddleware(thunk, loggerEnhancer)  // обращаемся к default явно
);
