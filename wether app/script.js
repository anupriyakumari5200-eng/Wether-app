const cityname = document.getElementById("city_name");
const search = document.getElementById("Search_btn");
const tempera_ture = document.getElementById("temperature");
const Precip_itation = document.getElementById("Precipitation");
const Humid_ity = document.getElementById("Humidity");
const Win_d = document.getElementById("Wind");
const daytime = document.getElementById("day_time");



async function getdata(cityname){
    const promise = await fetch(
         `http://api.weatherapi.com/v1/current.json?key=5d7625cb04204e6aa60151520260412&q=${cityname}&aqi=yes`
    );
    return await promise.json();
}

search.addEventListener("click", async () => {
    const value = cityname.value;
    const result = await getdata(value);
    tempera_ture.innerText = `Temperature ${result.current.temp_c}`;
    Precip_itation.innerText = `Precipitation ${result.current.precip_in}`;
    Humid_ity.innerText = `humidity ${result.current.humidity}`;
    Win_d.innerText = `Wind ${result.current.wind_mph}`;
    daytime.innerText = `localtime ${result.location.localtime}`;

     
});