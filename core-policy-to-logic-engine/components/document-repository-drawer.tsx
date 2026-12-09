"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp, FileText, FolderOpen, Plus } from "lucide-react"

const documents = [
  { id: "POL-2027-NCD-220.5", label: "POL-2027-NCD-220.5" },
  { id: "POL-2025-GA-901", label: "POL-2025-GA-901" },
]

export function DocumentRepositoryDrawer() {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState(documents[0].id)

  if (!open) {
    return (
      <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-6 py-1.5 lg:px-8">
        <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          <FolderOpen className="size-3.5" aria-hidden="true" />
          Document Repository — {active}
        </span>
        <Button
          size="sm"
          variant="ghost"
          className="h-6 text-[11px] text-muted-foreground"
          onClick={() => setOpen(true)}
        >
          <ChevronDown data-icon="inline-start" />
          Expand Drawer
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-6 py-2.5 lg:px-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-2 pr-2 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          <FolderOpen className="size-3.5" aria-hidden="true" />
          Repository
        </span>
        {documents.map((doc) => {
          const isActive = doc.id === active
          return (
            <button
              key={doc.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(doc.id)}
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[12px] transition-colors",
                isActive
                  ? "border-primary/35 bg-primary/8 text-foreground"
                  : "border-border bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <FileText
                className={cn(
                  "size-3.5",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
                aria-hidden="true"
              />
              {doc.label}
              {isActive ? (
                <span className="text-[10px] font-semibold tracking-[0.06em] text-primary">
                  [SELECTED]
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2">
        <Button size="sm">
          <Plus data-icon="inline-start" />
          Import / Upload Document
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="text-[11px] text-muted-foreground"
          onClick={() => setOpen(false)}
        >
          <ChevronUp data-icon="inline-start" />
          Retract Drawer
        </Button>
      </div>
    </div>
  )
}
