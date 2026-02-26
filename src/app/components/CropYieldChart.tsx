import { Card } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function CropYieldChart() {
  const data = [
    { month: "Jan", yield: 45 },
    { month: "Feb", yield: 52 },
    { month: "Mar", yield: 61 },
    { month: "Apr", yield: 58 },
    { month: "May", yield: 67 },
    { month: "Jun", yield: 73 },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-lg mb-4 text-gray-900">Crop Yield Tracking</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="yield" fill="#16a34a" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
