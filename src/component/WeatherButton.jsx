import React from "react";
import { Button } from 'react-bootstrap';


const WeatherButton = ({cities, setCity, setWeather, selectedCity}) => {

    return (
        <div className="button-group">
            {cities.map((item, index) => (
                <Button
                    variant={selectedCity?.toLowerCase() === item.toLowerCase() ? 'warning' : 'light'}
                    key={index}
                    onClick={() => setCity(item)}
                >
                    {item}
                </Button>
            ))}

            <Button
                variant={selectedCity === '' ? 'warning' : 'light'}
                onClick={() => { setCity(''); setWeather(); }}
            >
                Current Location
            </Button>
        </div>
    )
}

export default WeatherButton;
