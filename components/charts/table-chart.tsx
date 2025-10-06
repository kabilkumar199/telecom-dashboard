"use client"

import { useMemo } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { generateTableData } from "@/lib/mock-data"

export function TableComponent({ id }: { id: string }) {
  const data = useMemo(() => {
    if (id.includes("top-imsi")) {
      return generateTableData(["IMSI", "Requests", "Sessions"], 8)
    }
    if (id.includes("top-apn")) {
      return generateTableData(["APN", "Volume (GB)", "Users"], 8)
    }
    return generateTableData(["Name", "Value", "Status"], 8)
  }, [id])

  return (
    <div className="h-full overflow-auto">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border">
            {data.headers.map((header) => (
              <TableHead key={header} className="text-muted-foreground font-medium">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.rows.map((row, i) => (
            <TableRow key={i} className="border-border hover:bg-muted/50">
              {row.map((cell, j) => (
                <TableCell key={j} className="text-foreground">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
