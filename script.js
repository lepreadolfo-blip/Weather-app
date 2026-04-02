/**
 * Recupera i dati meteo correnti per una città utilizzando le API Open-Meteo.
 *
 * @async
 * @param {string} cityName - Nome della città (es. "Roma", "Milano", "Forlì")
 * @returns {Promise<Object>} Oggetto con meteo corrente: city, temperature, windspeed, humidity, description, icon
 * @throws {Error} Se il nome della città è vuoto o non valido
 */
async function getWeather(cityName) {
    if (!cityName || !cityName.trim()) {
        throw new Error("Per favore, inserisci un nome di città valido.");
    }
    if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(cityName)) {
        throw new Error("Inserisci solo lettere (nome città valido).");
    }

    try {
        // 1. Geocoding API
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`);
        if (!geoRes.ok) throw new Error("Errore recupero coordinate.");
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) throw new Error(`Città "${cityName}" non trovata.`);
        const { latitude, longitude, name } = geoData.results[0];

        // 2. Weather API
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m`);
        if (!weatherRes.ok) throw new Error("Errore recupero dati meteo.");
        const weatherJson = await weatherRes.json();
        const current = weatherJson.current_weather;
        const temperature = current.temperature;
        const windspeed = current.windspeed;
        const weathercode = current.weathercode;
        const humidity = weatherJson.hourly?.relativehumidity_2m?.[0] ?? "N/A";

        // 3. Codice meteo → descrizione + icona
        const weatherInfo = (() => {
            switch(weathercode){
                case 0: return { icon: "☀️", desc: "Sereno" };
                case 1: return { icon: "⛅", desc: "Parzialmente nuvoloso" };
                case 2: return { icon: "☁️", desc: "Nuvoloso" };
                case 3: return { icon: "☁️", desc: "Coperto" };
                case 45:
                case 48: return { icon: "🌫️", desc: "Nebbia" };
                case 51:
                case 61: return { icon: "🌧️", desc: "Pioggia" };
                case 71: return { icon: "❄️", desc: "Neve" };
                case 95: return { icon: "⛈️", desc: "Temporale" };
                default: return { icon: "❓", desc: "Non disponibile" };
            }
        })();

        return {
            city: name,
            temperature,
            windspeed,
            humidity,
            description: weatherInfo.desc,
            icon: weatherInfo.icon
        };
    } catch (error) {
        return { error: error.message };
    }
}

/**
 * Recupera la previsione meteo a 5 giorni per una città.
 *
 * @async
 * @param {string} cityName - Nome della città
 * @returns {Promise<Object>} Oggetto con città e array di forecast giornalieri
 */
async function get5DayForecast(cityName) {
    if (!cityName || !cityName.trim()) {
        throw new Error("Inserisci un nome di città valido.");
    }

    try {
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`);
        if (!geoRes.ok) throw new Error("Errore recupero coordinate.");
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) throw new Error(`Città "${cityName}" non trovata.`);
        const { latitude, longitude, name } = geoData.results[0];

        const forecastRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=Europe/Rome`
        );
        if (!forecastRes.ok) throw new Error("Errore recupero previsione.");
        const forecastData = await forecastRes.json();

        const weatherCodeMap = code => {
            switch(code){
                case 0: return { icon: "☀️", desc: "Sereno" };
                case 1: return { icon: "⛅", desc: "Parzialmente nuvoloso" };
                case 2: return { icon: "☁️", desc: "Nuvoloso" };
                case 3: return { icon: "☁️", desc: "Coperto" };
                case 45:
                case 48: return { icon: "🌫️", desc: "Nebbia" };
                case 51:
                case 61: return { icon: "🌧️", desc: "Pioggia" };
                case 71: return { icon: "❄️", desc: "Neve" };
                case 95: return { icon: "⛈️", desc: "Temporale" };
                default: return { icon: "❓", desc: "Non disponibile" };
            }
        };

        const dailyForecast = forecastData.daily.time.map((date, i) => {
            const code = forecastData.daily.weathercode[i];
            const weatherInfo = weatherCodeMap(code);
            return {
                date,
                temperature_max: forecastData.daily.temperature_2m_max[i],
                temperature_min: forecastData.daily.temperature_2m_min[i],
                weathercode: code,
                icon: weatherInfo.icon,
                description: weatherInfo.desc
            };
        });

        return {
            city: name,
            forecast: dailyForecast
        };

    } catch (error) {
        return { error: error.message };
    }
}

// Funzione per aggiornare output meteo corrente
function renderWeather(result) {
    const output = document.getElementById("output");
    if (result.error) {
        output.textContent = `❌ ${result.error}`;
        output.style.color = "red";
        return;
    }
    output.innerHTML = `
        🌆 Città: ${result.city}<br>
        🌡️ Temperatura: ${result.temperature}°C<br>
        💨 Vento: ${result.windspeed} km/h<br>
        💧 Umidità: ${result.humidity}%<br>
        ${result.icon} Condizione: ${result.description}
    `;
    output.style.color = "black";
}

// Funzione per visualizzare previsione 5 giorni
// Funzione per visualizzare previsione 5 giorni
function renderForecast(result) {
    const output = document.getElementById("output");

    if (result.error) {
        output.innerHTML = `<div class="error">❌ ${result.error}</div>`;
        return;
    }

    // Funzione interna per formattare la data gg/mm/aaaa
    const formatDate = dateStr => {
        const [year, month, day] = dateStr.split("-");
        return `${day}/${month}/${year}`;
    };

    // Container .forecast-list con padding/margine in CSS
    output.innerHTML = `<h3>Previsione 5 giorni per ${result.city}</h3>` +
        `<div class="forecast-list">` +
        result.forecast.map(d =>
            `<div class="forecast-day">
                <div class="icon">${d.icon}</div>
                <div class="forecast-info">
                    <div class="date">${formatDate(d.date)}</div>
                    <div class="desc">${d.description}</div>
                    <div class="temp">min ${d.temperature_min}°C, max ${d.temperature_max}°C</div>
                </div>
            </div>`
        ).join("") +
        `</div>`;
}
// Collegamento pulsanti
document.getElementById("getWeatherBtn").addEventListener("click", async () => {
    const city = document.getElementById("cityInput").value.trim();
    const output = document.getElementById("output");
    if (!city) { output.textContent = "❌ Inserisci una città."; return; }

    output.textContent = "⏳ Caricamento meteo in corso...";
    try {
        const result = await getWeather(city);
        renderWeather(result);
    } catch (err) {
        output.textContent = `❌ ${err.message}`;
    }
});

document.getElementById("getForecastBtn").addEventListener("click", async () => {
    const city = document.getElementById("cityInput").value.trim();
    const output = document.getElementById("output");
    if (!city) { output.textContent = "❌ Inserisci una città."; return; }

    output.textContent = "⏳ Caricamento previsione 5 giorni in corso...";
    try {
        const result = await get5DayForecast(city);
        renderForecast(result);
    } catch (err) {
        output.textContent = `❌ ${err.message}`;
    }
});