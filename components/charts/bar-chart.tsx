"use client"

import { useMemo } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { generateBarData } from "@/lib/mock-data"

export function BarChartComponent({ id, timeRange }: { id: string; timeRange: string }) {
  const data = useMemo(() => {
    if (id.includes("diameter-error")) {
      return generateBarData(["Site A", "Site B", "Site C", "Site D", "Site E"])
    }
    if (id.includes("roaming-anomalies")) {
      return generateBarData(["Partner 1", "Partner 2", "Partner 3", "Partner 4"])
    }
    return generateBarData(["Item 1", "Item 2", "Item 3", "Item 4"])
  }, [id, timeRange])

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} />
        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "6px",
            color: "hsl(var(--popover-foreground))",
          }}
        />
        <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
