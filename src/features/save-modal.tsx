import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface Props {
  isOpen: boolean
  onClose: () => void
  onSave: (data: { systemPrompt: string; tags: string[] }) => void
  input: string
  output: string
}

export const SaveModal = ({ isOpen, onClose, onSave, input, output }: Props) => {
  const [systemPrompt, setSystemPrompt] = useState("")
  const [tagInput, setTagInput] = useState("")
  const [tags, setTags] = useState<string[]>([])

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault()
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()])
      }
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove))
  }

  const handleSave = () => {
    onSave({ systemPrompt, tags })
    setSystemPrompt("")
    setTags([])
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="plasmo-sm:max-w-[500px] plasmo-font-mono">
        <DialogHeader>
          <DialogTitle>Review & Save Pair</DialogTitle>
        </DialogHeader>
        
        <div className="plasmo-grid plasmo-gap-4 plasmo-py-4">
          <div className="plasmo-space-y-2">
            <Label>Input (User Prompt)</Label>
            <div className="plasmo-p-2 plasmo-bg-muted plasmo-rounded-md plasmo-text-xs plasmo-max-h-24 plasmo-overflow-y-auto">
              {input}
            </div>
          </div>

          <div className="plasmo-space-y-2">
            <Label>Output (AI Response)</Label>
            <div className="plasmo-p-2 plasmo-bg-muted plasmo-rounded-md plasmo-text-xs plasmo-max-h-24 plasmo-overflow-y-auto">
              {output}
            </div>
          </div>

          <div className="plasmo-space-y-2">
            <Label htmlFor="systemPrompt">System Prompt / Persona</Label>
            <Textarea
              id="systemPrompt"
              placeholder="e.g. You are a helpful assistant..."
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </div>

          <div className="plasmo-space-y-2">
            <Label htmlFor="tags">Tags (Press Enter to add)</Label>
            <div className="plasmo-flex plasmo-flex-wrap plasmo-gap-1 plasmo-mb-2">
              {tags.map(tag => (
                <Badge key={tag} variant="secondary" className="plasmo-flex plasmo-items-center plasmo-gap-1">
                  {tag}
                  <X 
                    className="plasmo-w-3 plasmo-h-3 plasmo-cursor-pointer" 
                    onClick={() => removeTag(tag)}
                  />
                </Badge>
              ))}
            </div>
            <Input
              id="tags"
              placeholder="e.g. python, debugging"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save Pair</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}