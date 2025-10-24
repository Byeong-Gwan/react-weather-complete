import React from "react";
import { Button } from 'react-bootstrap';


const WeatherButton = ({cities, setCity, setWeather}) => {

    return (
        <div className="button-group">
            {cities.map((item, index) => (
                <Button variant="warning" key={index} onClick={() => setCity(item)}>{item}</Button>
            ))}

            <Button variant="warning" onClick={() => setWeather()}>Current Location</Button>
        </div>
    )
}

export default WeatherButton;
