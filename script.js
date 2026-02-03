class WeatherApp {
    constructor() {
        this.apiKey = 'demo'; // In real app, use actual API key
        this.baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.weatherInfo = document.getElementById('weatherInfo');
        this.loading = document.getElementById('loading');
        this.error = document.getElementById('error');

        this.initEventListeners();
        this.loadDefaultWeather();
    }

    initEventListeners() {
        this.searchBtn.addEventListener('click', () => this.searchWeather());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    async searchWeather() {
        const city = this.cityInput.value.trim();
        if (!city) return;

        this.showLoading();

        try {
            // Simulate API call with demo data
            await this.simulateApiCall();
            const weatherData = this.getDemoWeatherData(city);
            this.displayWeather(weatherData);
        } catch (error) {
            this.showError();
        }
    }

    simulateApiCall() {
        return new Promise((resolve) => {
            setTimeout(resolve, 1500); // Simulate network delay
        });
    }

    getDemoWeatherData(city) {
        const weatherConditions = [
            { description: 'sunny', icon: '☀️', temp: 28 },
            { description: 'partly cloudy', icon: '⛅', temp: 22 },
            { description: 'cloudy', icon: '☁️', temp: 18 },
            { description: 'rainy', icon: '🌧️', temp: 15 },
            { description: 'stormy', icon: '⛈️', temp: 12 }
        ];

        const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];

        return {
            name: city.charAt(0).toUpperCase() + city.slice(1),
            main: {
                temp: randomWeather.temp + Math.floor(Math.random() * 10) - 5,
                feels_like: randomWeather.temp + Math.floor(Math.random() * 6) - 3,
                humidity: 50 + Math.floor(Math.random() * 40),
                pressure: 1000 + Math.floor(Math.random() * 50)
            },
            weather: [{
                description: randomWeather.description,
                icon: randomWeather.icon
            }],
            wind: {
                speed: 5 + Math.floor(Math.random() * 20)
            }
        };
    }

    displayWeather(data) {
        document.getElementById('cityName').textContent = data.name;
        document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('description').textContent = data.weather[0].description;
        document.getElementById('weatherIcon').textContent = data.weather[0].icon;
        document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
        document.getElementById('humidity').textContent = `${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${Math.round(data.wind.speed)} km/h`;
        document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;

        this.hideLoading();
        this.hideError();
        this.showWeatherInfo();
    }

    loadDefaultWeather() {
        const defaultData = this.getDemoWeatherData('London');
        this.displayWeather(defaultData);
    }

    showLoading() {
        this.weatherInfo.style.display = 'none';
        this.error.style.display = 'none';
        this.loading.style.display = 'flex';
    }

    hideLoading() {
        this.loading.style.display = 'none';
    }

    showWeatherInfo() {
        this.weatherInfo.style.display = 'block';
    }

    showError() {
        this.loading.style.display = 'none';
        this.weatherInfo.style.display = 'none';
        this.error.style.display = 'block';

        setTimeout(() => {
            this.hideError();
            this.showWeatherInfo();
        }, 3000);
    }

    hideError() {
        this.error.style.display = 'none';
    }
}

// Initialize the weather app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});