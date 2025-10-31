function getweather() {
  const inputRef = document.querySelector("#cityname");
  const cityname = inputRef.value;
  const res = axios.get(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityname}`);
  console.log(res);
  res
    .then((data) => {
      console.log("Then")
      console.log(data);
      const weather = data.data.current.temp_c
      const divRef = document.querySelector("#weather")
      divRef.innerHTML = `
      <h2>Weather Information</h2>
      <p>Temperature is: ${weather}</p>
      <p>Farhanheit is: ${data.data.current.temp_f}</p>
      <p>Country is: ${data.data.location.country}</p>
      <p>Name is: ${data.data.location.name}</p>
      <p>Region is: ${data.data.location.region}</p>
      <p>Humadity is: ${data.data.current.humidity}</p>
<p>LocalTime is: ${data.data.location.localtime}</p>
      `
    })
    .catch((error) => {
      console.log("Catch")
      console.log(error);
    });
}