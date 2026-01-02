"use client";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { OrderChartType } from "@repo/types";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { use } from "react";

const chartConfig = {
  total: {
    label: "Tổng đơn hàng",
    color: "var(--chart-1)",
  },
  successful: {
    label: "Đơn thành công",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

const AppBarChart = ({ dataPromise }: { dataPromise: Promise<OrderChartType[]> }) => {
  const chartData = use(dataPromise);

  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">Thống kê đơn hàng theo tháng</h1>
      <ChartContainer config={chartConfig} className="min-h-75 w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.replace("Tháng ", "T")}
          />
          <YAxis
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            label={{ value: "Số lượng đơn", angle: -90, position: "insideLeft" }}
          />
          <ChartTooltip
            content={<ChartTooltipContent />}
            cursor={{ fill: "rgba(0, 0, 0, 0.05)" }}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="total"
            fill="var(--color-total)"
            radius={[4, 4, 0, 0]}
            name="Tổng đơn hàng"
          />
          <Bar
            dataKey="successful"
            fill="var(--color-successful)"
            radius={[4, 4, 0, 0]}
            name="Đơn thành công"
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
};

export default AppBarChart;