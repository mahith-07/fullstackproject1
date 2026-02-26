import { Card } from "./ui/card";
import { Droplets, Thermometer, Activity, AlertTriangle } from "lucide-react";

export function FarmMetrics() {
  const metrics = [
    {
      title: "Soil Moisture",
      value: "65%",
      icon: Droplets,
      status: "optimal",
      color: "blue",
      change: "+5%"
    },
    {
      title: "Temperature",
      value: "28°C",
      icon: Thermometer,
      status: "normal",
      color: "orange",
      change: "+2°C"
    },
    {
      title: "Crop Health",
      value: "92%",
      icon: Activity,
      status: "excellent",
      color: "green",
      change: "+3%"
    },
    {
      title: "Alerts",
      value: "2",
      icon: AlertTriangle,
      status: "attention",
      color: "red",
      change: "Pending"
    },
  ];

  const colorMap = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.title} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`p-3 rounded-lg ${colorMap[metric.color as keyof typeof colorMap]}`}>
                <Icon className="size-6" />
              </div>
              <span className="text-sm text-gray-500">{metric.change}</span>
            </div>
            <div className="text-2xl text-gray-900 mb-1">{metric.value}</div>
            <div className="text-sm text-gray-600">{metric.title}</div>
          </Card>
        );
      })}
    </div>
  );
}
