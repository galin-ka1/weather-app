import React from 'react';
import { useSelector } from 'react-redux';
import Form from './Form.jsx';

const Data = () => {
    const quote = useSelector(state => state.quote); // получаем строку quote из Redux


    return (
        <div>
            <Form />
            <p>{quote}</p>
        </div>
    );
};

export default Data;
