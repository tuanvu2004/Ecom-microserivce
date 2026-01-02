"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "Tháng 1", desktop: 186, mobile: 80 },
  { month: "Tháng 2", desktop: 305, mobile: 200 },
  { month: "Tháng 3", desktop: 237, mobile: 120 },
  { month: "Tháng 4", desktop: 73, mobile: 190 },
  { month: "Tháng 5", desktop: 209, mobile: 130 },
  { month: "Tháng 6", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Máy tính bàn",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Di động",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const AppLineChart = () => {
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">Xu hướng lượt truy cập theo tháng</h1>
      
      <ChartContainer config={chartConfig} className="min-h-75 w-full mt-6">
        <LineChart
          accessibilityLayer
          data={chartData}
          margin={{
            left: 12,
            right: 12,
            top: 20,
            bottom: 10,
          }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(value) => value.replace("Tháng ", "T")}
          />
          
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            label={{
              value: "Số lượt truy cập",
              angle: -90,
              position: "insideLeft",
              style: { textAnchor: "middle" },
            }}
          />
          
          <ChartTooltip
            cursor={{ stroke: "rgba(0,0,0,0.1)", strokeWidth: 2 }}
            content={<ChartTooltipContent />}
          />
          
          <Line
            dataKey="mobile"
            type="monotone"
            stroke="var(--color-mobile)"
            strokeWidth={3}
            dot={{ fill: "var(--color-mobile)", r: 4 }}
            activeDot={{ r: 6 }}
            name="Di động"
          />
          
          <Line
            dataKey="desktop"
            type="monotone"
            stroke="var(--color-desktop)"
            strokeWidth={3}
            dot={{ fill: "var(--color-desktop)", r: 4 }}
            activeDot={{ r: 6 }}
            name="Máy tính bàn"
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
};

export default AppLineChart;