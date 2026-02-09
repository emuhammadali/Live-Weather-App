const GEO_API_URL = 'https://wft-geo-db.p.rapidapi.com/v1/geo';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';

// 1. Apni Key Yahan Paste Karein (Screenshot wali)
const WEATHER_API_KEY = 'f5ca18c6382d58e1283472aa81246782';
const GEO_API_OPTIONS = {
  method: 'GET',
  headers: {
    // Ye key theek hai, lekin agar cities search na hon toh RapidAPI par check karein
    'X-RapidAPI-Key': '4f0dcce84bmshac9e329bd55fd14p17ec6fjsnff18c2e61917',
    'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
  },
};

export async function fetchWeatherData(lat, lon) {
  try {
    const [weatherPromise, forecastPromise] = await Promise.all([
      fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`),
      fetch(`${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`)
    ]);

    // Error handling check
    if (!weatherPromise.ok || !forecastPromise.ok) {
        throw new Error('Weather API Error: Key might not be verified yet');
    }

    const weatherResponse = await weatherPromise.json();
    const forecastResponse = await forecastPromise.json();
    
    return [weatherResponse, forecastResponse];
  } catch (error) {
    console.error("Fetch Error:", error);
    throw error; // Isse UI ko pata chalega ke error aaya hai
  }
}

export async function fetchCities(input) {
  try {
    const response = await fetch(
      `${GEO_API_URL}/cities?minPopulation=100000&namePrefix=${input}`,
      GEO_API_OPTIONS
    );

    if (!response.ok) throw new Error('Cities API Error');

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Cities Error:", error);
    return { data: [] }; // Empty array return karein taaki app crash na ho
  }
}