"use client"

import { useMemo } from "react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { generateTimeSeriesData } from "@/lib/mock-data"

export function AreaChartComponent({ id, timeRange }: { id: string; timeRange: string }) {
  const data = useMemo(() => {
    if (id.includes("gtpu-throughput")) {
      return generateTimeSeriesData(timeRange, ["overall", "apn1", "apn2"])
    }
    return generateTimeSeriesData(timeRange, ["value"])
  }, [id, timeRange])

  const getFillColor = (index: number) => {
    const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"]
    return colors[index % colors.length]
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          {Object.keys(data[0] || {})
            .filter((key) => key !== "time")
            .map((key, index) => (
              <linearGradient key={key} id={`color${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={getFillColor(index)} stopOpacity={0.8} />
                <stop offset="95%" stopColor={getFillColor(index)} stopOpacity={0.1} />
              </linearGradient>
            ))}
        </defs>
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
          .map((key) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={getFillColor(Object.keys(data[0]).indexOf(key) - 1)}
              fillOpacity={1}
              fill={`url(#color${key})`}
            />
          ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}
