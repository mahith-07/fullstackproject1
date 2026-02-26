import { Card } from "./ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";
import { MarketDetailsDialog } from "./MarketDetailsDialog";

export function MarketPrices() {
  const [selectedCrop, setSelectedCrop] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const marketData = [
    { crop: "Wheat", price: 245, change: 5.2, unit: "₹/quintal", trending: "up" },
    { crop: "Rice", price: 310, change: -2.1, unit: "₹/quintal", trending: "down" },
    { crop: "Cotton", price: 6800, change: 8.5, unit: "₹/quintal", trending: "up" },
    { crop: "Sugarcane", price: 285, change: 3.2, unit: "₹/quintal", trending: "up" },
    { crop: "Maize", price: 195, change: -1.5, unit: "₹/quintal", trending: "down" },
    { crop: "Soybean", price: 4250, change: 4.8, unit: "₹/quintal", trending: "up" },
  ];

  const handleCropClick = (item: any) => {
    setSelectedCrop(item);
    setDialogOpen(true);
  };

  return (
    <>
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-gray-900">Market Prices</h3>
          <span className="text-sm text-gray-500">Updated today</span>
        </div>
        
        <div className="space-y-3">
          {marketData.map((item) => (
            <button
              key={item.crop}
              onClick={() => handleCropClick(item)}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div>
                <div className="text-gray-900">{item.crop}</div>
                <div className="text-sm text-gray-500">{item.unit}</div>
              </div>
              <div className="text-right">
                <div className="text-gray-900">₹{item.price}</div>
                <div
                  className={`text-sm flex items-center gap-1 justify-end ${
                    item.trending === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {item.trending === "up" ? (
                    <TrendingUp className="size-4" />
                  ) : (
                    <TrendingDown className="size-4" />
                  )}
                  {Math.abs(item.change)}%
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      <MarketDetailsDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        crop={selectedCrop}
      />
    </>
  );
}