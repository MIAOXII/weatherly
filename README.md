<div align="center">

<img src="og-image.png" alt="Weatherly, a modern weather dashboard by Miaoxii" width="100%">

# ☀️ Weatherly

**Live weather, hourly updates and a 7-day forecast, in one clean dashboard.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-weatherlyforecast.vercel.app-141210?style=for-the-badge&logo=vercel&logoColor=white)](https://weatherlyforecast.vercel.app/)
[![Built with](https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JS-f6d96b?style=for-the-badge&logoColor=141210)](#-tech-stack)
[![Data](https://img.shields.io/badge/Weather%20data-Open--Meteo-b7cbef?style=for-the-badge&logoColor=141210)](https://open-meteo.com/)

</div>

---

## ✨ Overview

Weatherly shows the weather for your **current location** or any place you search for. You get the current temperature and condition, the next 24 hours, a temperature trend, sun and UV info, and a full 7-day outlook. Save the places you check often and find them later under **Favourites**.

## 🚀 Features

| | Feature | What it does |
|:-:|---|---|
| 🔍 | **Smart search** | Suggestions appear as you type. Use ↑ ↓ and Enter to pick a place. |
| 📍 | **My location** | Shows the weather where you are (needs browser permission). |
| 🌡️ | **Current weather** | Big temperature, condition icon and a ♡ Save button. |
| ⏱️ | **Next 24 hours** | A swipeable strip of hourly forecasts. |
| 📈 | **Temperature trend** | A chart of how the temperature changes over time. |
| 🌤️ | **By condition** | See the mix of clear, cloudy and rainy hours at a glance. |
| ☀️ | **Sun & UV** | UV index plus sunrise and sunset times. |
| 📋 | **Weather details** | Humidity, wind, visibility, pressure and more. |
| 📅 | **7-day forecast** | A day-by-day summary for the coming week. |
| ♡ | **Favourites** | Save places and open them in one click. |
| °C/°F | **Unit switch** | Switch between Celsius and Fahrenheit anytime. |

## 🗺️ Pages

| Page | File | Shows |
|---|---|---|
| Dashboard | `index.html` | Overview of everything |
| Hourly | `hourly.html` | Hour-by-hour forecast |
| 7-Day Forecast | `forecast.html` | Day-by-day forecast |
| Details | `details.html` | Humidity, wind, UV, sun times |
| Favourites | `favourites.html` | Your saved places |

## 🛠️ Tech Stack

- **HTML5** for structure and SEO meta tags (Open Graph, Twitter Card, JSON-LD)
- **CSS3** with variables for theming and responsive layouts
- **Vanilla JavaScript** (ES modules), with no frameworks
- **Open-Meteo API** for weather and geocoding data
- **localStorage** to save favourites and unit in your browser

## 📁 Project Structure

```
weatherly/
├── index.html · hourly.html · forecast.html · details.html · favourites.html
├── css/        → one file per part of the UI
├── js/
│   ├── app.js          → shared page setup
│   ├── features/       → theme, search, location, unit, favourites…
│   ├── pages/          → page-specific rendering
│   ├── services/       → weather and geocoding API calls
│   └── utils/          → storage, formatting, DOM helpers
├── favicon.png · apple-touch-icon.png · og-image.png
└── robots.txt
```

## ▶️ Run Locally

The app uses ES modules, so open it through a local server rather than by double-clicking the file.

```bash
# 1. Clone the repo
git clone https://github.com/MIAOXII/weatherly.git
cd weatherly

# 2. Start a local server (pick one)
npx serve .                 # Node.js
python3 -m http.server 8000 # Python

# 3. Open http://localhost:8000
```

## 📝 Notes

- Weather data comes from [Open-Meteo](https://open-meteo.com/), so it is only as current as that service.
- Favourites and settings are stored in your browser and will not sync across devices.
- Location features need your permission in the browser.

## 👤 Author

Built with ❤️ by **[Miaoxii](https://miaoxii.vercel.app/)**
[![GitHub](https://img.shields.io/badge/GitHub-MIAOXII-141210?style=flat&logo=github)](https://github.com/MIAOXII)

---

<div align="center">

If you like this project, give it a ⭐ on GitHub!

</div>
