"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useSectionNotes } from "@/components/section-notes-context"
import { MessageSquare } from "lucide-react"

export function SectionNoteButton({ zone }: { zone: string }) {
  const { addNote } = useSectionNotes()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")

  function handleSave() {
    addNote(zone, text)
    setText("")
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Add note to ${zone}`}
        onClick={() => setOpen(true)}
        className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <MessageSquare className="size-3.5" aria-hidden="true" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[14px]">Add note — {zone}</DialogTitle>
            <DialogDescription className="text-[12px]">
              This note will appear in the Analyst Scratchpad notes feed.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your section commentary here…"
            className="min-h-24 resize-none text-[13px]"
            autoFocus
          />
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} disabled={!text.trim()}>
              Save Note
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
