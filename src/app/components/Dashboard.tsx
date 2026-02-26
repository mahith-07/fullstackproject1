import { FarmMetrics } from "./FarmMetrics";
import { WeatherWidget } from "./WeatherWidget";
import { MarketPrices } from "./MarketPrices";
import { CropYieldChart } from "./CropYieldChart";

export function Dashboard() {
  return (
    <section id="dashboard" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl text-gray-900 mb-2">Farm Dashboard</h2>
          <p className="text-gray-600">Monitor your farm's key metrics and performance in real-time.</p>
        </div>

        {/* Metrics */}
        <div className="mb-8">
          <FarmMetrics />
        </div>

        {/* Weather and Market */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <WeatherWidget />
          <MarketPrices />
        </div>

        {/* Chart */}
        <CropYieldChart />
      </div>
    </section>
  );
}