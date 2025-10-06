"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { GripVertical, X, BarChart3, LineChart, AreaChart, Table } from "lucide-react"
import { LineChartComponent } from "@/components/charts/line-chart"
import { BarChartComponent } from "@/components/charts/bar-chart"
import { AreaChartComponent } from "@/components/charts/area-chart"
import { TableComponent } from "@/components/charts/table-chart"

type ChartWidgetProps = {
  id: string
  title: string
  type: "line" | "bar" | "area" | "table"
  timeRange: string
  onRemove: (id: string) => void
  onChangeType: (id: string, type: "line" | "bar" | "area" | "table") => void
  onDragStart: (id: string) => void
  onDragEnd: () => void
}

export function ChartWidget({
  id,
  title,
  type,
  timeRange,
  onRemove,
  onChangeType,
  onDragStart,
  onDragEnd,
}: ChartWidgetProps) {
  const renderChart = () => {
    switch (type) {
      case "line":
        return <LineChartComponent id={id} timeRange={timeRange} />
      case "bar":
        return <BarChartComponent id={id} timeRange={timeRange} />
      case "area":
        return <AreaChartComponent id={id} timeRange={timeRange} />
      case "table":
        return <TableComponent id={id} />
      default:
        return null
    }
  }

  return (
    <Card className="h-full flex flex-col border-0 shadow-none">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 pt-4">
        <div className="flex items-center gap-2 flex-1">
          <div
            className="drag-handle cursor-move text-muted-foreground hover:text-foreground"
            draggable
            onDragStart={() => onDragStart(id)}
            onDragEnd={onDragEnd}
          >
            <GripVertical className="h-4 w-4" />
          </div>
          <CardTitle className="text-sm font-medium text-foreground">{title}</CardTitle>
        </div>
        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                {type === "line" && <LineChart className="h-4 w-4" />}
                {type === "bar" && <BarChart3 className="h-4 w-4" />}
                {type === "area" && <AreaChart className="h-4 w-4" />}
                {type === "table" && <Table className="h-4 w-4" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onChangeType(id, "line")}>
                <LineChart className="mr-2 h-4 w-4" />
                Line Chart
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeType(id, "bar")}>
                <BarChart3 className="mr-2 h-4 w-4" />
                Bar Chart
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeType(id, "area")}>
                <AreaChart className="mr-2 h-4 w-4" />
                Area Chart
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onChangeType(id, "table")}>
                <Table className="mr-2 h-4 w-4" />
                Table
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(id)}
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0">{renderChart()}</CardContent>
    </Card>
  )
}
