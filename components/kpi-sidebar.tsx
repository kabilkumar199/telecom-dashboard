"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Activity, Database, Network, Users, TrendingUp, AlertCircle, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

type KpiItem = {
  id: string
  title: string
  icon: React.ReactNode
  type: "line" | "bar" | "area" | "table"
}

const availableKpis: KpiItem[] = [
  {
    id: "gtpc-cps",
    title: "GTP-C CPS",
    icon: <Activity className="h-4 w-4" />,
    type: "line",
  },
  {
    id: "gtpu-throughput",
    title: "GTP-U Throughput",
    icon: <TrendingUp className="h-4 w-4" />,
    type: "area",
  },
  {
    id: "diameter-error",
    title: "Diameter Error Rate",
    icon: <AlertCircle className="h-4 w-4" />,
    type: "bar",
  },
  {
    id: "top-imsi",
    title: "Top IMSI by Requests",
    icon: <Users className="h-4 w-4" />,
    type: "table",
  },
  {
    id: "top-apn",
    title: "Top APNs by Volume",
    icon: <Database className="h-4 w-4" />,
    type: "table",
  },
  {
    id: "diameter-latency",
    title: "Diameter Latency",
    icon: <Network className="h-4 w-4" />,
    type: "line",
  },
  {
    id: "roaming-anomalies",
    title: "Roaming Anomalies",
    icon: <Globe className="h-4 w-4" />,
    type: "bar",
  },
]

export function KpiSidebar({ open }: { open: boolean }) {
  const handleDragStart = (e: React.DragEvent, kpi: KpiItem) => {
    e.dataTransfer.setData("application/json", JSON.stringify(kpi))
    e.dataTransfer.effectAllowed = "copy"
  }

  return (
    <div
      className={cn(
        "border-r border-border bg-card transition-all duration-300",
        open ? "w-64" : "w-0 overflow-hidden",
      )}
    >
      <div className="p-4">
        <h2 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wide">Available KPIs</h2>
        <div className="space-y-2">
          {availableKpis.map((kpi) => (
            <Card
              key={kpi.id}
              draggable
              onDragStart={(e) => handleDragStart(e, kpi)}
              className="cursor-move p-3 hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="text-primary">{kpi.icon}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{kpi.title}</p>
                  <p className="text-xs text-muted-foreground capitalize">{kpi.type} chart</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
