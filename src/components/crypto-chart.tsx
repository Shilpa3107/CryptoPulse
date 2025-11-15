"use client";

import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useEffect, useState } from "react";

const chartConfig = {
  price: {
    label: "Price (USD)",
    color: "hsl(var(--accent))",
  },
};

type ChartData = {
  date: string;
  price: number;
};

type CryptoChartProps = {
  symbol: string;
  exchange: string;
};

export function CryptoChart({ symbol, exchange }: CryptoChartProps) {
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    // Simple hash function to generate a different seed for each symbol and exchange
    let seed = 0;
    const combinedString = symbol + exchange;
    for (let i = 0; i < combinedString.length; i++) {
      seed = (seed << 5) - seed + combinedString.charCodeAt(i);
      seed |= 0; // Convert to 32bit integer
    }

    const data = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      
      // Use the seed to create a deterministic-random starting price
      const basePrice = 45000 + (seed % 10000);
      const randomFactor = (seed % 100) / 100;

      return {
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        price: basePrice + Math.sin(i * 0.5 + randomFactor * Math.PI) * 2000 + (Math.random() - 0.5) * 1000,
      };
    });
    setChartData(data);
  }, [symbol, exchange]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Data for {symbol} on {exchange}</CardTitle>
        <CardDescription>Price trend for the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value, index) => {
                if (chartData.length === 0) return "";
                const date = new Date(chartData[index].date);
                if (date.getDate() % 7 === 1 || index === 0 || index === chartData.length - 1) {
                  return value;
                }
                return "";
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickCount={5}
              domain={["dataMin - 5000", "dataMax + 5000"]}
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <defs>
              <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="price"
              type="natural"
              fill="url(#fillPrice)"
              stroke="var(--color-price)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
