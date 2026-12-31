# Weatherly

Live weather website (HTML, CSS, JavaScript). Data: Open-Meteo.

## Chalane ka tareeqa
Import/export (ES modules) ke liye local server chahiye. File par double-click karne se JavaScript nahi chalegi.

1. VS Code mein folder kholein.
2. "Live Server" extension install karein.
3. index.html par right-click, phir "Open with Live Server".

Ya terminal mein: `python -m http.server` phir http://localhost:8000 kholein.

## Folders
- js/pages: har page ki file
- js/features: har feature ki file
- js/services: API calls
- js/utils: helper functions
- css: har section ki style


## Accessibility and reliability

- Use Tab and Shift+Tab to move through controls; focus indicators remain visible.
- Use the city search with Arrow Up/Down, Enter and Escape.
- The mobile navigation supports keyboard opening and Escape to close.
- Refresh requests can be retried while a previous request is still running.
- Weather and city search use the Open-Meteo public APIs; live results require an internet connection.
- The app stores selected city, unit and favourite cities in browser storage.
- After deployment, add a sitemap with the final absolute page URLs and matching canonical URLs. The permanent project domain was not provided, so no guessed canonical domain is included.
