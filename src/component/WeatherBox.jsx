import React from "react";


const WeatherBox = ({weather}) => {
    console.log('', weather);
    // 화씨 계산 (안전한 접근)
    const fahrenheit = Math.floor((((weather?.main?.temp) * 9/5 + 32)) * 100) / 100;

    return <div className='weather-box'>
        <div>{weather?.name}</div>
        <h2>{weather?.main?.temp}C / {fahrenheit}F</h2>
        <h3>{weather?.weather?.[0]?.main}</h3>
    </div>
}

export default WeatherBox;
