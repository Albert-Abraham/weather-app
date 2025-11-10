#!/usr/bin/env node
const axios = require('axios');

const args = process.argv.slice(2);
const city = args.join(' ').trim();

if (!city) {
  console.error('Usage: node index.js "City Name"');
  process.exit(1);
}

async function getWeather(city) {
  try {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
    const res = await axios.get(url, { timeout: 10000 });
    const data = res.data;

    if (!data || !data.current_condition || !data.current_condition[0]) {
      throw new Error('Unexpected response from weather service');
    }

    const cond = data.current_condition[0];
    const tempC = cond.temp_C;
    const desc = (cond.weatherDesc && cond.weatherDesc[0] && cond.weatherDesc[0].value) || 'Unknown';

    console.log(`Weather in ${city}: ${tempC}°C, ${desc}`);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      console.error(`City not found: ${city}`);
    } else {
      console.error('Failed to fetch weather:', err.message);
    }
    process.exit(1);
  }
}

getWeather(city);
