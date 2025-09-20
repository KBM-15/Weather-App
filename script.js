const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const initMessage = document.getElementById('initMessage');
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');

const apiKey = '2785787ceb685f0775bc1f639acac118';

// Function to fetch weather data from api
async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`City not found: ${response.status}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Error fetching weather data:', error);
        alert('Could not fetch weather data. Please check the city name and try again.');
        return null;
    }
}

// Function to update UI
function updateWeatherUI(data) {
    const { name } = data;
    const { icon, description } = data.weather[0];
    const { temp, feels_like, humidity } = data.main;
    const { speed } = data.wind;

    cityName.textContent = name;
    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    weatherIcon.alt = description;
    temperature.textContent = `${Math.round(temp)}°C`;
    weatherDescription.textContent = description;
    feelsLike.textContent = `${Math.round(feels_like)}°C`;
    humidity.textContent = `${humidity}%`;
    windSpeed.textContent = `${speed} m/s`;

    weatherCard.style.display = 'block';
    initMessage.style.display = 'none';
}

// main handling function
async function handleSearch() {
    const city = cityInput.value.trim();

    if (city === '') {
        alert('Please enter a city name.');
        return;
    }

    const weatherData = await getWeatherData(city);

    if (weatherData) {
        updateWeatherUI(weatherData);
    }
}

searchBtn.addEventListener('click', handleSearch);

// to search when the user presses "Enter" 
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});