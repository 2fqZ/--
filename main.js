// 如需真实数据，请到 https://openweathermap.org/ 申请免费 KEY 并替换
const API_KEY = "YOUR_API_KEY";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", searchWeather);
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchWeather();
});

async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) return showError("请输入城市名称");

    loading.style.display = "block";
    error.style.display = "none";
    weatherInfo.style.display = "none";

    try {
        // 未填 KEY 时给出模拟数据
        if (API_KEY === "YOUR_API_KEY") {
            setTimeout(() => {
                loading.style.display = "none";
                displayWeather({
                    name: city,
                    main: {
                        temp: 25,
                        feels_like: 28,
                        humidity: 65,
                        pressure: 1013,
                    },
                    weather: [{ description: "晴天", main: "Clear" }],
                    wind: { speed: 3.5, deg: 180 },
                });
            }, 800);
            return;
        }

        const res = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=zh_cn`
        );
        if (!res.ok) throw new Error("城市未找到");

        const data = await res.json();
        loading.style.display = "none";
        displayWeather(data);
    } catch (err) {
        loading.style.display = "none";
        showError(err.message === "城市未找到" ? "未找到该城市，请检查输入" : "获取天气数据失败，请稍后重试");
    }
}

function displayWeather(data) {
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("weatherDesc").textContent = data.weather[0].description;
    document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("windSpeed").textContent = `${data.wind.speed} m/s`;
    document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;
    weatherInfo.style.display = "block";
}

function showError(msg) {
    error.textContent = msg;
    error.style.display = "block";
}