const weatherConditions = ['sunny', 'partly-cloudy', 'cloudy', 'rainy', 'stormy', 'snowy', 'windy', 'foggy'];

const weatherEmojis = {
  sunny: '☀️',
  'partly-cloudy': '⛅',
  cloudy: '☁️',
  rainy: '🌧️',
  stormy: '⛈️',
  snowy: '❄️',
  windy: '💨',
  foggy: '🌫️',
};

const seasonalWeather = {
  spring: { tempRange: [14, 24], conditions: ['sunny', 'partly-cloudy', 'rainy', 'cloudy'] },
  summer: { tempRange: [24, 36], conditions: ['sunny', 'partly-cloudy', 'sunny', 'sunny'] },
  fall:   { tempRange: [10, 22], conditions: ['partly-cloudy', 'cloudy', 'rainy', 'sunny'] },
  winter: { tempRange: [0, 12], conditions: ['cloudy', 'snowy', 'rainy', 'foggy'] },
};

const tropicalWeather = {
  spring: { tempRange: [26, 33], conditions: ['sunny', 'partly-cloudy', 'rainy'] },
  summer: { tempRange: [28, 35], conditions: ['sunny', 'rainy', 'stormy', 'sunny'] },
  fall:   { tempRange: [25, 32], conditions: ['partly-cloudy', 'rainy', 'sunny'] },
  winter: { tempRange: [24, 30], conditions: ['sunny', 'sunny', 'partly-cloudy'] },
};

const coldWeather = {
  spring: { tempRange: [2, 12], conditions: ['cloudy', 'rainy', 'partly-cloudy', 'windy'] },
  summer: { tempRange: [10, 20], conditions: ['sunny', 'partly-cloudy', 'cloudy'] },
  fall:   { tempRange: [0, 10], conditions: ['cloudy', 'windy', 'rainy', 'foggy'] },
  winter: { tempRange: [-10, 2], conditions: ['snowy', 'cloudy', 'windy', 'foggy'] },
};

const destinationClimate = {
  paris: 'temperate', tokyo: 'temperate', bali: 'tropical', 'new-york': 'temperate',
  santorini: 'temperate', dubai: 'hot', rome: 'temperate', 'swiss-alps': 'cold',
  marrakech: 'hot', kyoto: 'temperate', 'cape-town': 'temperate', barcelona: 'temperate',
  'machu-picchu': 'cold', maldives: 'tropical', iceland: 'cold', sydney: 'temperate',
};

function getClimateData(climate) {
  if (climate === 'tropical') return tropicalWeather;
  if (climate === 'cold') return coldWeather;
  if (climate === 'hot') {
    return {
      spring: { tempRange: [28, 38], conditions: ['sunny', 'sunny', 'partly-cloudy'] },
      summer: { tempRange: [35, 45], conditions: ['sunny', 'sunny', 'windy'] },
      fall:   { tempRange: [25, 35], conditions: ['sunny', 'partly-cloudy', 'sunny'] },
      winter: { tempRange: [18, 28], conditions: ['sunny', 'partly-cloudy', 'sunny'] },
    };
  }
  return seasonalWeather;
}

function getSeason(month) {
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'fall';
  return 'winter';
}

function randomInRange(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

export function generateWeatherForDate(destinationId, date) {
  const climate = destinationClimate[destinationId] || 'temperate';
  const climateData = getClimateData(climate);
  const month = new Date(date).getMonth() + 1;
  const season = getSeason(month);
  const data = climateData[season];
  const condition = data.conditions[Math.floor(Math.random() * data.conditions.length)];
  const temp = randomInRange(data.tempRange[0], data.tempRange[1]);
  const humidity = condition === 'rainy' ? randomInRange(70, 95) : randomInRange(30, 65);
  const wind = condition === 'windy' ? randomInRange(25, 50) : randomInRange(5, 20);

  return {
    date,
    condition,
    emoji: weatherEmojis[condition],
    tempHigh: temp,
    tempLow: temp - randomInRange(4, 10),
    humidity,
    windSpeed: wind,
    uvIndex: condition === 'sunny' ? randomInRange(6, 11) : randomInRange(1, 5),
    precipitation: ['rainy', 'stormy'].includes(condition) ? randomInRange(40, 90) : randomInRange(0, 15),
  };
}

export function generateForecast(destinationId, startDate, days) {
  const forecast = [];
  const start = new Date(startDate);
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    forecast.push(generateWeatherForDate(destinationId, d.toISOString().split('T')[0]));
  }
  return forecast;
}

export { weatherEmojis, weatherConditions };
