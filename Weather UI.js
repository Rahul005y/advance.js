let btn = document.getElementById("checkBtn");
let loading = document.querySelector(".loading");
let error = document.querySelector(".error");
let weatherBox = document.querySelector(".weather");

btn.onclick = () => {
  let city = document.getElementById("city").value;

  loading.style.display = "block";
  error.style.display = "none";
  weatherBox.style.display = "none";

  fakeWeather(city)
    .then((temp) => {
      loading.style.display = "none";
      weatherBox.innerText = `Temperature: ${temp}°C`;
      weatherBox.style.display = "block";
    })
    .catch(() => {
      loading.style.display = "none";
      error.style.display = "block";
    });
};

function fakeWeather(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let data = { delhi: 28, mumbai: 30, pune: 25, noida: 26 };
      data[city.toLowerCase()] ? resolve(data[city.toLowerCase()]) : reject();
    }, 2000);
  });
}
