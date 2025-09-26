const baseUrl="https://api.weatherapi.com/v1/current.json?key=2cae60bd5e9f49a7baa84535251607"
export const getWeatherdataforCity= async (city) => {
    const response = await fetch(`${baseUrl}&q=${city}&aqi=yes`);
    const data = await response.json();
    return data;
}