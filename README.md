🌦️ Weather App JS
📌 Panoramica

Questa è una semplice applicazione web sviluppata in JavaScript che consente agli utenti di inserire il nome di una città e visualizzare i dati meteo correnti e la previsione per i prossimi 5 giorni utilizzando le API di Open-Meteo.

L’app recupera:

Temperatura
Velocità del vento
Umidità
Descrizione del meteo
Previsione giornaliera (min/max, condizione, icona)
⚙️ Installazione

Non sono richieste installazioni particolari.

Requisiti:
Browser moderno (Chrome, Edge, Firefox)
Connessione Internet
Avvio:
Clona o scarica il progetto
Apri la cartella weather-app-js
Apri il file index.html nel browser
🚀 Guida all’uso
Inserisci il nome di una città (es. Roma, Milano, Forlì)
Clicca su Mostra Meteo per i dati correnti
Clicca su Prossimi giorni per visualizzare la previsione a 5 giorni
Visualizza i dati aggiornati
🧪 Output di esempio
Meteo corrente
🌆 Città: Roma
🌡️ Temperatura: 22.5°C
💨 Vento: 10 km/h
💧 Umidità: 60%
☀️ Condizione: Sereno
Previsione 5 giorni
Previsione 5 giorni per Roma
01/04/2026: ☀️ Sereno, min 12°C, max 22°C
02/04/2026: ⛅ Parzialmente nuvoloso, min 13°C, max 23°C
03/04/2026: ☁️ Nuvoloso, min 14°C, max 21°C
04/04/2026: 🌧️ Pioggia, min 11°C, max 19°C
05/04/2026: ☀️ Sereno, min 12°C, max 22°C
✨ Funzionalità
Recupero coordinate tramite API Geocoding
Recupero dati meteo in tempo reale
Previsione meteo a 5 giorni
Visualizzazione user-friendly con icone e descrizioni
Gestione errori:
città non valida
input vuoto
errori API/rete
Validazione input (supporto caratteri accentati)
Messaggio di caricamento durante le richieste
Logging per debug e analisi
🔮 Miglioramenti futuri
Interfaccia grafica più avanzata
Aggiornamento automatico dei dati
Autocomplete città
Integrazione con mappe interattive
Dettagli meteo aggiuntivi per ciascun giorno (vento, umidità, probabilità di pioggia)
📚 API utilizzate
Open-Meteo Geocoding API
Open-Meteo Weather Forecast API
👨‍💻 Autore

Progetto sviluppato come esercizio pratico per l’integrazione API, gestione errori e visualizzazione forecast in JavaScript.