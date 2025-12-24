import { useEffect, useState } from "react"
import { dbService } from "@/lib/db-service"
import { exportService, type ExportFormat } from "@/lib/export-service"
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
import { Trash2, Download, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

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

  const handleExport = (format: ExportFormat) => {
    const content = exportService.toJSonL(pairs, format)
    const filename = `few-shot-dataset-${format.toLowerCase()}-${Date.now()}.jsonl`
    exportService.downloadFile(content, filename)
  }

  return (
    <div className="plasmo-space-y-4">
      <div className="plasmo-flex plasmo-justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="plasmo-flex plasmo-items-center plasmo-gap-2">
              <Download className="plasmo-h-4 plasmo-w-4" />
              Export Dataset
              <ChevronDown className="plasmo-h-4 plasmo-w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleExport("OPENAI")}>
              OpenAI JSONL
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport("ANTHROPIC")}>
              Anthropic JSONL
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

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
    </div>
  )
}