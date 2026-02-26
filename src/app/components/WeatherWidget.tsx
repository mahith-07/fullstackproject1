import { Card } from "./ui/card";
import { Cloud, CloudRain, Sun, Wind } from "lucide-react";

export function WeatherWidget() {
  const currentWeather = {
    temp: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    wind: 12,
    precipitation: 20
  };

  const forecast = [
    { day: "Mon", temp: 30, icon: Sun, rain: 10 },
    { day: "Tue", temp: 27, icon: CloudRain, rain: 60 },
    { day: "Wed", temp: 29, icon: Cloud, rain: 30 },
    { day: "Thu", temp: 31, icon: Sun, rain: 5 },
    { day: "Fri", temp: 28, icon: Cloud, rain: 25 },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg mb-4 text-gray-900">Weather Forecast</h3>
      
      {/* Current Weather */}
      <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-4xl text-gray-900">{currentWeather.temp}°C</div>
            <div className="text-gray-600">{currentWeather.condition}</div>
          </div>
          <Cloud className="size-16 text-blue-400" />
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-gray-600">Humidity</div>
            <div className="text-gray-900">{currentWeather.humidity}%</div>
          </div>
          <div>
            <div className="text-gray-600">Wind</div>
            <div className="text-gray-900">{currentWeather.wind} km/h</div>
          </div>
          <div>
            <div className="text-gray-600">Rain</div>
            <div className="text-gray-900">{currentWeather.precipitation}%</div>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="grid grid-cols-5 gap-2">
        {forecast.map((day) => {
          const Icon = day.icon;
          return (
            <div key={day.day} className="text-center p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="text-sm text-gray-600 mb-1">{day.day}</div>
              <Icon className="size-6 mx-auto mb-1 text-blue-500" />
              <div className="text-sm text-gray-900">{day.temp}°</div>
              <div className="text-xs text-blue-600">{day.rain}%</div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
