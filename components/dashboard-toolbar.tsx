"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RefreshCw, Moon, Sun, PanelLeftClose, PanelLeft } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

type DashboardToolbarProps = {
  timeRange: string
  onTimeRangeChange: (value: string) => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export function DashboardToolbar({
  timeRange,
  onTimeRangeChange,
  onToggleSidebar,
  sidebarOpen,
}: DashboardToolbarProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="text-muted-foreground hover:text-foreground"
        >
          {sidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
        </Button>
        <h1 className="text-xl font-semibold text-foreground">Telecom NMS Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <Select value={timeRange} onValueChange={onTimeRangeChange}>
          <SelectTrigger className="w-[140px] bg-secondary text-secondary-foreground">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5m">Last 5 minutes</SelectItem>
            <SelectItem value="15m">Last 15 minutes</SelectItem>
            <SelectItem value="1h">Last 1 hour</SelectItem>
            <SelectItem value="6h">Last 6 hours</SelectItem>
            <SelectItem value="24h">Last 24 hours</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="icon"
          onClick={() => window.location.reload()}
          className="text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="text-muted-foreground hover:text-foreground bg-transparent"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </div>
  )
}
