const apiKey = '0a03f44e25e53172ec264e704b0eca03';
const weatherInfo = document.getElementById('weatherInfo');
const mainContainer = document.getElementById('mainContainer');
const darkModeToggle = document.getElementById('darkModeToggle');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const cityInput = document.getElementById('cityInput');
let isDarkMode = false;

// Toggle dark mode on/off with icon toggle
darkModeToggle.onclick = () => {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode', isDarkMode);
  mainContainer.classList.toggle('dark-mode', isDarkMode);
  darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
};

// Weather icon logic
function getWeatherIcon(id, description) {
  if (id >= 200 && id < 300) return '⛈️';
  if (id >= 300 && id < 600) return '🌧️';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫️';
  if (id === 800) {
    if (description.includes('night')) return '🌙';
    else return '☀️';
  }
  if (id > 800 && id < 900) return '☁️';
  return '❓';
}

// Animated moving emojis
function createMovingEmoji(emoji, animation, duration, delay, size, posPercent) {
  const emojiElement = document.createElement('div');
  emojiElement.textContent = emoji;
  emojiElement.className = 'weather-emoji';
  emojiElement.style.fontSize = size + 'px';
  emojiElement.style.animationName = animation;
  emojiElement.style.animationDuration = duration + 's';
  emojiElement.style.animationDelay = delay + 's';
  if (animation === 'moveRight') {
    emojiElement.style.top = posPercent + '%';
  } else {
    emojiElement.style.left = posPercent + '%';
  }
  document.body.appendChild(emojiElement);
  emojiElement.addEventListener('animationend', () => emojiElement.remove());
}

function clearEmojis() {
  document.querySelectorAll('.weather-emoji').forEach(el => el.remove());
}

// Temperature-based multicolor gradient
function getGradientByTemperature(temp) {
  if (temp <= 0) {
    // Cold: blue shades
    return 'linear-gradient(135deg, #98c9f5 0%, #29539b 100%)';
  } else if (temp > 0 && temp <= 15) {
    // Cool: blue-green to light green
    return 'linear-gradient(135deg, #bbf0e8 0%, #16a085 100%)';
  } else if (temp > 15 && temp <= 25) {
    // Mild: green-yellow
    return 'linear-gradient(135deg, #fffbe0 0%, #ffe066 100%)';
  } else if (temp > 25 && temp <= 35) {
    // Warm: yellows to orange
    return 'linear-gradient(135deg, #ffe066 0%, #ff8800 100%)';
  } else {
    // Hot: orange to red
    return 'linear-gradient(135deg, #ffae42 0%, #e63946 100%)';
  }
}

getWeatherBtn.onclick = async () => {
  const city = cityInput.value.trim();
  if (!city) {
    weatherInfo.innerHTML = '<p>Please enter a city name.</p>';
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 200) {
      const temp = data.main.temp;
      const weatherId = data.weather[0].id;
      const weatherDesc = data.weather[0].description.toLowerCase();
      const icon = getWeatherIcon(weatherId, weatherDesc);

      weatherInfo.innerHTML = `
        <h2>${data.name} ${icon}</h2>
        <p>Temperature: ${temp} °C</p>
        <p>${data.weather[0].description}</p>
      `;

      if (!isDarkMode) {
        document.body.style.background = getGradientByTemperature(temp);
      } else {
        document.body.style.background = "linear-gradient(135deg, #232526 0%, #434343 100%)";
      }

      clearEmojis();

      if (weatherId >= 200 && weatherId < 300) {
        for (let i = 0; i < 5; i++) {
          createMovingEmoji('⛈️', 'moveDown', 10 + Math.random() * 5, i * 2, 30 + Math.random() * 20, Math.random() * 100);
        }
      } else if (weatherId >= 300 && weatherId < 600) {
        for (let i = 0; i < 10; i++) {
          createMovingEmoji('🌧️', 'moveDown', 8 + Math.random() * 6, i * 1.5, 20 + Math.random() * 20, Math.random() * 100);
        }
      } else if (weatherId === 800) {
        const emoji = weatherDesc.includes('night') ? '🌙' : '☀️';
        createMovingEmoji(emoji, 'moveRight', 20, 0, 50, 20);
        createMovingEmoji(emoji, 'moveRight', 25, 10, 40, 50);
      } else if (weatherId > 800 && weatherId < 900) {
        for (let i = 0; i < 3; i++) {
          createMovingEmoji('☁️', 'moveRight', 30 + i * 5, i * 10, 60 - i * 10, 10 + i * 20);
        }
      } else {
        createMovingEmoji('🌤️', 'moveRight', 20, 0, 50, 30);
        createMovingEmoji('🌥️', 'moveRight', 22, 5, 45, 60);
      }
    } else {
      weatherInfo.innerHTML = `<p>City not found.</p>`;
      document.body.style.background = isDarkMode ? "linear-gradient(135deg, #232526 0%, #434343 100%)" : "linear-gradient(135deg, #f0f8ff 0%, #add8e6 100%)";
      clearEmojis();
    }
  } catch (error) {
    weatherInfo.innerHTML = `<p>Error retrieving data.</p>`;
    document.body.style.background = isDarkMode ? "linear-gradient(135deg, #232526 0%, #434343 100%)" : "linear-gradient(135deg, #f0f8ff 0%, #add8e6 100%)";
    clearEmojis();
  }
};
