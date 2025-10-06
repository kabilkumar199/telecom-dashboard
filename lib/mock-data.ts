export function generateTimeSeriesData(timeRange: string, series: string[]) {
  const points = getPointsForTimeRange(timeRange)
  const data = []

  for (let i = 0; i < points; i++) {
    const time = getTimeLabel(i, points, timeRange)
    const point: Record<string, string | number> = { time }

    series.forEach((s) => {
      point[s] = Math.floor(Math.random() * 1000) + 500
    })

    data.push(point)
  }

  return data
}

export function generateBarData(categories: string[]) {
  return categories.map((name) => ({
    name,
    value: Math.floor(Math.random() * 100) + 10,
  }))
}

export function generateTableData(headers: string[], rows: number) {
  const data = {
    headers,
    rows: [] as string[][],
  }

  for (let i = 0; i < rows; i++) {
    const row = headers.map((header, index) => {
      if (header.toLowerCase().includes("imsi")) {
        return `310${Math.floor(Math.random() * 1000000000000000)}`
      }
      if (header.toLowerCase().includes("apn")) {
        return `apn${i + 1}.example.com`
      }
      if (header.toLowerCase().includes("request") || header.toLowerCase().includes("session")) {
        return `${Math.floor(Math.random() * 10000)}`
      }
      if (header.toLowerCase().includes("volume") || header.toLowerCase().includes("gb")) {
        return `${(Math.random() * 1000).toFixed(2)}`
      }
      if (header.toLowerCase().includes("user")) {
        return `${Math.floor(Math.random() * 5000)}`
      }
      if (header.toLowerCase().includes("status")) {
        return Math.random() > 0.5 ? "Active" : "Idle"
      }
      return `Value ${i + 1}-${index + 1}`
    })
    data.rows.push(row)
  }

  return data
}

function getPointsForTimeRange(timeRange: string): number {
  switch (timeRange) {
    case "5m":
      return 30
    case "15m":
      return 45
    case "1h":
      return 60
    case "6h":
      return 72
    case "24h":
      return 96
    case "7d":
      return 84
    default:
      return 60
  }
}

function getTimeLabel(index: number, total: number, timeRange: string): string {
  const now = new Date()
  const interval = getIntervalMs(timeRange) / total

  const time = new Date(now.getTime() - (total - index) * interval)

  if (timeRange === "7d") {
    return time.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
}

function getIntervalMs(timeRange: string): number {
  switch (timeRange) {
    case "5m":
      return 5 * 60 * 1000
    case "15m":
      return 15 * 60 * 1000
    case "1h":
      return 60 * 60 * 1000
    case "6h":
      return 6 * 60 * 60 * 1000
    case "24h":
      return 24 * 60 * 60 * 1000
    case "7d":
      return 7 * 24 * 60 * 60 * 1000
    default:
      return 60 * 60 * 1000
  }
}
