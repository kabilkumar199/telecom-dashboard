"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { ChartWidget } from "@/components/chart-widget"

type Widget = {
  id: string
  title: string
  type: "line" | "bar" | "area" | "table"
  x: number
  y: number
  w: number
  h: number
}

const initialWidgets: Widget[] = [
  { id: "gtpc-cps", title: "GTP-C CPS - Sessions Create/Update/Delete", type: "line", x: 0, y: 0, w: 6, h: 3 },
  { id: "gtpu-throughput", title: "GTP-U Throughput (Gbps)", type: "area", x: 6, y: 0, w: 6, h: 3 },
  { id: "diameter-error", title: "Diameter Error Rate % by Site", type: "bar", x: 0, y: 3, w: 6, h: 3 },
  { id: "diameter-latency", title: "Diameter Latency (p50/p95/p99)", type: "line", x: 6, y: 3, w: 6, h: 3 },
]

export function DashboardGrid({ timeRange }: { timeRange: string }) {
  const [widgets, setWidgets] = useState<Widget[]>(initialWidgets)
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null)
  const [resizingWidget, setResizingWidget] = useState<string | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const handleDragStart = useCallback((id: string) => {
    setDraggedWidget(id)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDraggedWidget(null)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const data = e.dataTransfer?.getData("application/json")
      if (!data) return

      try {
        const kpi = JSON.parse(data)
        const newWidget: Widget = {
          id: `${kpi.id}-${Date.now()}`,
          title: kpi.title,
          type: kpi.type,
          x: 0,
          y: widgets.length > 0 ? Math.max(...widgets.map((w) => w.y + w.h)) : 0,
          w: 6,
          h: 3,
        }

        setWidgets((prev) => [...prev, newWidget])
      } catch (error) {
        console.error("Failed to parse dropped data:", error)
      }
    },
    [widgets],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const handleRemoveWidget = useCallback((id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const handleChangeChartType = useCallback((id: string, type: "line" | "bar" | "area" | "table") => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, type } : w)))
  }, [])

  return (
    <div
      ref={gridRef}
      className="flex-1 overflow-auto p-6 bg-background"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="grid grid-cols-12 gap-4 auto-rows-[100px]">
        {widgets.map((widget) => (
          <div
            key={widget.id}
            className="bg-card rounded-lg border border-border transition-opacity"
            style={{
              gridColumn: `span ${widget.w}`,
              gridRow: `span ${widget.h}`,
              opacity: draggedWidget === widget.id ? 0.5 : 1,
            }}
          >
            <ChartWidget
              id={widget.id}
              title={widget.title}
              type={widget.type}
              timeRange={timeRange}
              onRemove={handleRemoveWidget}
              onChangeType={handleChangeChartType}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
