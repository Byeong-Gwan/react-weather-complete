import { useState, useEffect } from 'react'
import './App.css'
import WeatherBox from './component/WeatherBox.jsx';
import WeatherButton from './component/WeatherButton.jsx';
import init from './assets/init.png'
import clouds from  './assets/clouds.png';
import rain from './assets/rain.png';
import snow from './assets/snow.png';
import wind from './assets/wind.png';

const weather_image = {
  init: { name: 'init', img: init }, 
  clouds: { name: 'Clouds', img: clouds },
  rain: { name: 'Rain', img: rain },
  snow: { name: 'Snow', img: snow },
  wind: { name: 'Wind', img: wind }
};


// 1. 앱 실행 시 현재 위치기반 날씨 노출
// 2. 날씨 정보에는 도시, 섭씨, 화씨 날씨 상태
// 3. 5개의 버튼 (1개는 현재위치, 4개는 다른 도시)
// 4. 도시 버튼 클릭 시 도시별 날씨 노출
// 5. 현재 위치 버튼 클릭 시 다시 현위치 기반 날씨 노출
// 6. 데이터를 들고오는 동안 로딩 스피너 누출
// 선택. 초기 이미지 및 날씨별 이미지 노출(선택)
function App() {

  const [weather, setWeather] = useState(null);
  // OpenWeather의 main 값을 기반으로 이미지 선택, 매칭 실패 시 init 사용
  const currentCondition = weather?.weather?.[0]?.main;

  const currentImg =
    Object.values(weather_image).find((todayWeather) =>
        todayWeather.name === currentCondition)?.img
      || weather_image.init.img;

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude
      const lon = position.coords.longitude;
      getWeatherByCurrentLocation(lat, lon)

      console.log('lat: ', lat, 'lon: ', lon);
    });
  }

  const getWeatherByCurrentLocation = async (lat, lon) => {
    const apiKeyVal = `5bae92620c690ba69b721cfa67366934`;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKeyVal}&units=metric`

    let response = await fetch(url);
    let data = await response.json();
    setWeather(data);
  }

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `url(${currentImg})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center'
    }}>
      <div className='container'>
        <WeatherBox weather={weather} weatherImg={currentImg} />
        <WeatherButton />
      </div>

    </div>
  )
}

export default App

