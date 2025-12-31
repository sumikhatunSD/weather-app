 const apiKey = "830dd6ac3dd061cde285ce67e13dc7a8"; 
        const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

        const searchBox = document.querySelector(".search input");
        const searchBtn = document.querySelector(".search button");
        const weatherIcon = document.querySelector(".weather-icon");

        async function checkWeather(city) {
            // Fetch data from API
            const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

            // Handle Error (If city name is wrong)
            if(response.status == 404){
                document.querySelector(".error").style.display = "block";
                document.querySelector(".weather").style.display = "none";
            } else {
                // Parse JSON data
                var data = await response.json();

                // Update HTML elements with data
                document.querySelector(".city").innerHTML = data.name;
                document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
                document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
                document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

                // Update Image based on weather condition code
                // We use the icon code provided by the API directly
                const iconCode = data.weather[0].icon;
                weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

                document.querySelector(".weather").style.display = "block";
                document.querySelector(".error").style.display = "none";
            }
        }

        // Add Event Listener to Button
        searchBtn.addEventListener("click", ()=>{
            checkWeather(searchBox.value);
        })

        // Allow pressing "Enter" key
        searchBox.addEventListener("keypress", (e)=>{
            if (e.key === 'Enter') {
                checkWeather(searchBox.value);
            }
        })