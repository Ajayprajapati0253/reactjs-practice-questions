import React, { useEffect, useState } from 'react'

export default function Fourteen() {
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                // ❗ Use 2.5 API (free) instead of 3.0
              fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units={metric&appid=5770390ce2f835e44b97205996121b03}`)
                    .then((response) => response.json())
                    .then((data) => {
                        console.log("API RESPONSE => ", data);
                        setWeather(data);
                    }
                );

            });
        }
    }, []);

    return (
        <div>
            {
                weather ? (
                    <div>
                        <h2>Current weather</h2>

                        {/* temperature */}
                        <p>Temperature: {weather.current.temp}</p>

                        {/* description (correct path) */}
                        <p>Conditions: {weather.current.weather[0].description}</p>
                    </div>
                ) : (
                    <p>Loading....</p>
                )
            }
        </div>
    )
}


