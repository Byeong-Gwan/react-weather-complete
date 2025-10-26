import React from "react";


const WeatherBox = ({weather}) => {
    console.log('', weather);
    // 안전한 온도 계산 (데이터 미도착 시 NaN 방지)
    const celsius = weather?.main?.temp;
    const fahrenheit = Number.isFinite(celsius)
        ? Math.round((celsius * 9/5 + 32) * 100) / 100
        : null;

    return <div className='weather-box'>
        <div>{weather?.name ?? ''}</div>
        <h2>
            {Number.isFinite(celsius) ? `${celsius}C` : `--C`} / {Number.isFinite(fahrenheit) ? `${fahrenheit}F` : `--F`}
        </h2>
        <h3>{weather?.weather?.[0]?.main ?? ''}</h3>
    </div>
}

export default WeatherBox;
