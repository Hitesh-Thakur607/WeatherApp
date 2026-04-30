const baseUrl = import.meta.env.VITE_WEATHER_API_URL;
export const getWeatherdataforCity = async (city) => {
  const response = await fetch(`${baseUrl}&q=${city}&aqi=yes`);
  const data = await response.json();
  return data;
};