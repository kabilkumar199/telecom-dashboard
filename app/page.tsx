"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardToolbar } from "@/components/dashboard-toolbar"
import { DashboardGrid } from "@/components/dashboard-grid"
import { KpiSidebar } from "@/components/kpi-sidebar"
import { ThemeProvider } from "@/components/theme-provider"

export default function Home() {
  const [timeRange, setTimeRange] = useState("1h")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <ThemeProvider defaultTheme="dark">
      <DashboardLayout>
        <DashboardToolbar
          timeRange={timeRange}
          onTimeRangeChange={setTimeRange}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        <div className="flex flex-1 overflow-hidden">
          <KpiSidebar open={sidebarOpen} />
          <DashboardGrid timeRange={timeRange} />
        </div>
      </DashboardLayout>
    </ThemeProvider>
  )
}
