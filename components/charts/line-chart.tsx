"use client"

import { useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { generateTimeSeriesData } from "@/lib/mock-data"

export function LineChartComponent({ id, timeRange }: { id: string; timeRange: string }) {
  const data = useMemo(() => {
    if (id.includes("gtpc-cps")) {
      return generateTimeSeriesData(timeRange, ["create", "update", "delete"])
    }
    if (id.includes("diameter-latency")) {
      return generateTimeSeriesData(timeRange, ["p50", "p95", "p99"])
    }
    return generateTimeSeriesData(timeRange, ["value"])
  }, [id, timeRange])

  const getStrokeColor = (index: number) => {
    const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"]
    return colors[index % colors.length]
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "6px",
            color: "hsl(var(--popover-foreground))",
          }}
        />
        <Legend />
        {Object.keys(data[0] || {})
          .filter((key) => key !== "time")
          .map((key, index) => (
            <Line key={key} type="monotone" dataKey={key} stroke={getStrokeColor(index)} strokeWidth={2} dot={false} />
          ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
