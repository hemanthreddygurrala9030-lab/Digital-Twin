"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { day: "Mon", productive: 5, distracting: 3 },
  { day: "Tue", productive: 6, distracting: 4 },
  { day: "Wed", productive: 4, distracting: 2 },
  { day: "Thu", productive: 7, distracting: 3 },
  { day: "Fri", productive: 5, distracting: 5 },
  { day: "Sat", productive: 2, distracting: 6 },
  { day: "Sun", productive: 1, distracting: 4 },
]

const chartConfig = {
  productive: {
    label: "Productive",
    color: "hsl(var(--chart-1))",
  },
  distracting: {
    label: "Distracting",
    color: "hsl(var(--chart-2))",
  },
}

export function WeeklyTrendsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}h`}
        />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="productive" fill="var(--color-productive)" radius={4} />
        <Bar dataKey="distracting" fill="var(--color-distracting)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
