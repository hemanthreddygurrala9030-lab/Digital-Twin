"use client"

import { Pie, PieChart, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { activity: "Work", time: 45, fill: "var(--color-work)" },
  { activity: "Social", time: 25, fill: "var(--color-social)" },
  { activity: "Entertainment", time: 20, fill: "var(--color-entertainment)" },
  { activity: "Learning", time: 10, fill: "var(--color-learning)" },
]

const chartConfig = {
  time: {
    label: "Time (%)",
  },
  work: {
    label: "Work Tools",
    color: "hsl(var(--chart-1))",
  },
  social: {
    label: "Social Media",
    color: "hsl(var(--chart-2))",
  },
  entertainment: {
    label: "Entertainment",
    color: "hsl(var(--chart-4))",
  },
  learning: {
    label: "Learning",
    color: "hsl(var(--chart-5))",
  },
}

export function TimeAllocationChart() {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-[300px]"
    >
      <PieChart>
        <Tooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="time"
          nameKey="activity"
          innerRadius={60}
          strokeWidth={5}
        />
        <ChartLegend
          content={<ChartLegendContent nameKey="activity" />}
          className="-translate-y-[2rem] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
        />
      </PieChart>
    </ChartContainer>
  )
}
