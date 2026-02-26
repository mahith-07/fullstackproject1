import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import { useState } from "react";

interface MarketDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  crop: {
    crop: string;
    price: number;
    change: number;
    unit: string;
    trending: string;
  } | null;
}

export function MarketDetailsDialog({ open, onOpenChange, crop }: MarketDetailsDialogProps) {
  if (!crop) return null;

  const priceHistory = [
    { date: "Feb 20", price: crop.price - 15 },
    { date: "Feb 21", price: crop.price - 10 },
    { date: "Feb 22", price: crop.price - 5 },
    { date: "Feb 23", price: crop.price - 3 },
    { date: "Feb 24", price: crop.price - 2 },
    { date: "Feb 25", price: crop.price },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{crop.crop} Market Details</DialogTitle>
          <DialogDescription>
            Current market prices and trends for {crop.crop}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Current Price */}
          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Current Price</span>
              <div
                className={`flex items-center gap-1 ${
                  crop.trending === "up" ? "text-green-600" : "text-red-600"
                }`}
              >
                {crop.trending === "up" ? (
                  <TrendingUp className="size-4" />
                ) : (
                  <TrendingDown className="size-4" />
                )}
                {Math.abs(crop.change)}%
              </div>
            </div>
            <div className="text-3xl text-gray-900">₹{crop.price}</div>
            <div className="text-sm text-gray-600">{crop.unit}</div>
          </div>

          {/* Price History */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-3">7-Day Price History</h4>
            <div className="space-y-2">
              {priceHistory.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{item.date}</span>
                  <span className="text-gray-900">₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Market Insights */}
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex gap-2 mb-2">
              <Info className="size-5 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-1">Market Insights</h4>
                <p className="text-sm text-gray-600">
                  {crop.trending === "up" 
                    ? `${crop.crop} prices are showing an upward trend due to increased demand and favorable weather conditions.`
                    : `${crop.crop} prices have decreased slightly due to higher supply in the market.`
                  }
                </p>
              </div>
            </div>
          </div>

          <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
