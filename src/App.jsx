import { useState, useEffect } from 'react'
import './App.css'
import WeatherBox from './component/WeatherBox.jsx';
import WeatherButton from './component/WeatherButton.jsx';
import init from './assets/init.png'
import clear from './assets/clear.png';
import clouds from  './assets/clouds.png';
import rain from './assets/rain.png';
import snow from './assets/snow.png';
import wind from './assets/wind.png';
import { ClipLoader } from "react-spinners";

/*
* - 상수: image 가져오기 위해 객체 선언
*/
const weather_image = {
  init: { name: 'init', img: init },
  clear: { name: 'Clear', img: clear },
  clouds: { name: 'Clouds', img: clouds },
  rain: { name: 'Rain', img: rain },
  snow: { name: 'Snow', img: snow },
  wind: { name: 'Wind', img: wind }
};

// 상수
const apiKeyVal = `5bae92620c690ba69b721cfa67366934`; // api key
const url = 'https://api.openweathermap.org/data/2.5/weather?' // 공통으로 사용되는 url


// 1. 앱 실행 시 현재 위치기반 날씨 노출
// 2. 날씨 정보에는 도시, 섭씨, 화씨 날씨 상태
// 3. 5개의 버튼 (1개는 현재위치, 4개는 다른 도시)
// 4. 도시 버튼 클릭 시 도시별 날씨 노출
// 5. 현재 위치 버튼 클릭 시 다시 현위치 기반 날씨 노출
// 6. 데이터를 들고오는 동안 로딩 스피너 누출
// 선택. 초기 이미지 및 날씨별 이미지 노출(선택)
function App() {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('');
  const cities = ['paris','seoul', 'tokyo', 'new york'];

  // OpenWeather의 main 값을 기반으로 이미지 선택, 매칭 실패 시 init 사용
  const currentCondition = weather?.weather?.[0]?.main;

  /*
  * 날씨별 이미지 처리
  */
  const currentImg =
    Object.values(weather_image).find((todayWeather) =>
        todayWeather.name === currentCondition)?.img
      || weather_image.init.img;

  /*
  * 현재 위치 정보
  */
  const getCurrentLocation = (useFallbackOnError = false) => {
    // 권한 팝업/좌표 대기 동안 로딩 표시
    setLoading(true);
    // 보안 컨텍스트 확인 (HTTPS 또는 localhost)
    if (!window.isSecureContext) {
      setLoading(false);
      if (useFallbackOnError) {
        setCity('seoul');
      } else {
        alert('현재 위치를 사용하려면 HTTPS 환경에서 접속해야 합니다. 배포(https) 또는 터널(ngrok/localtunnel)로 접속해주세요.');
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude // 위도
        const lon = position.coords.longitude; // 경도
        getWeatherByCurrentLocation(lat, lon)
      },
      (error) => {
        console.error('Geolocation error:', error);
        setLoading(false);
        if (useFallbackOnError) {
          // 초기 진입 시에는 기본 도시로 대체
          setCity('seoul');
        } else {
          // 사용자가 명시적으로 눌렀다면 안내만
          const msg =
            error.code === error.PERMISSION_DENIED
              ? '위치 권한이 거부되었습니다. 브라우저 사이트 설정에서 위치 권한을 허용해주세요.'
              : '현재 위치를 가져오지 못했습니다. 네트워크 상태를 확인하거나 잠시 후 다시 시도해주세요.';
          alert(msg);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000, // 10초 후 타임아웃
        maximumAge: 300000, // 5분 내 캐시 허용
      }
    );
  }

  /*
  * 현 위치 날씨정보 조회
  */
  const getWeatherByCurrentLocation = async (lat, lon) => {
    const currentLocation = `${url}lat=${lat}&lon=${lon}&appid=${apiKeyVal}&units=metric`

    setLoading(true);
    let response = await fetch(currentLocation);
    let data = await response.json();
    setWeather(data);
    setLoading(false);
  }

  /*
  * 선택한 도시 날씨정보 조회
  */
  const getWeatherByCity = async () => {
    const cityName = `${url}q=${city}&appid=${apiKeyVal}&units=metric`;

    setLoading(true);
    let response = await fetch(cityName);
    let data = await response.json();
    setWeather(data);
    setLoading(false);
  }

  // useEffect(() => {})
  useEffect(() => {
    // city 값이 '' 이면 현재 날씨정보 아니면 선택한 도시 날씨정보 조회
    city === '' ? getCurrentLocation(true) : getWeatherByCity();
  }, [city]);

  return (
    <div className="app-bg" style={{
      minHeight: '100vh',
      backgroundImage: `url(${currentImg})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center'
    }}>
      {loading ? (
      <div className='container'>
        <ClipLoader
          color={'#000'}
          loading={loading}
        />
      </div>) : (
      <div className='container'>
        {weather && (
          <WeatherBox weather={weather} weatherImg={currentImg} />
        )}
        <WeatherButton
          cities={cities}
          setCity={setCity}
          setWeather={() => getCurrentLocation(false)}
          selectedCity={city}
        />
      </div>
      )}
    </div>
  )
}

export default App

