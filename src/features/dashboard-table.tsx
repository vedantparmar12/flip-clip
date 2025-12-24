import { useEffect, useState } from "react"
import { dbService } from "@/lib/db-service"
import type { CapturedPair } from "@/lib/db"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

export function DashboardTable() {
  const [pairs, setPairs] = useState<CapturedPair[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const data = await dbService.getAllPairs()
    setPairs(data)
  }

  const handleDelete = async (id: number) => {
    await dbService.deletePair(id)
    loadData()
  }

  return (
    <div className="plasmo-rounded-md plasmo-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>System Prompt</TableHead>
            <TableHead>Input</TableHead>
            <TableHead>Output</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead className="plasmo-w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pairs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="plasmo-text-center plasmo-py-10">
                No pairs captured yet.
              </TableCell>
            </TableRow>
          ) : (
            pairs.map((pair) => (
              <TableRow key={pair.id}>
                <TableCell className="plasmo-max-w-[200px] plasmo-truncate" title={pair.systemPrompt}>
                  {pair.systemPrompt || "-"}
                </TableCell>
                <TableCell className="plasmo-max-w-[300px] plasmo-truncate" title={pair.input}>
                  {pair.input}
                </TableCell>
                <TableCell className="plasmo-max-w-[300px] plasmo-truncate" title={pair.output}>
                  {pair.output}
                </TableCell>
                <TableCell>
                  <div className="plasmo-flex plasmo-gap-1 plasmo-flex-wrap">
                    {pair.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="plasmo-text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => pair.id && handleDelete(pair.id)}
                  >
                    <Trash2 className="plasmo-h-4 plasmo-w-4 plasmo-text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}