export function changeBackground(condition) {
    const weatherClassMap = {
        "Rain": "rain-background",
        "Clouds": "clouds-background",
        "Thunderstorm": "thunderstorm-background",
        "Atmosphere": "atmosphere-background",
        "Drizzle": "drizzle-background",
        "Snow": "snow-background",
        "Clear": "clear-background",
        "Mist": "mist-background"
    };

    return weatherClassMap[condition] || "sunny-background";
}
