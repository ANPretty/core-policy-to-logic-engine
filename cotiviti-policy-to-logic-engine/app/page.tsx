"use client"

import { useState, useRef } from "react"
import { HeaderBar } from "@/components/header-bar"
import { LeftSidebar } from "@/components/left-sidebar"
import { ZoneContextCompiler } from "@/components/zone-context-compiler"
import { ZoneRuleEngine, type RuleStatus } from "@/components/zone-rule-engine"
import { ZoneScratchpadDock } from "@/components/zone-scratchpad-dock"
import { ZoneSourcePolicy } from "@/components/zone-source-policy"
import { SectionNotesProvider } from "@/components/section-notes-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CircleCheckBig, GripVertical, X } from "lucide-react"
import { cn } from "@/lib/utils"

type InsightTile = {
  id: string
  title: string
  content: string
}

// ── Draggable insight tile ────────────────────────────────────────────────────
function InsightTile({
  tile,
  onRemove,
  onDragStart,
  onDragOver,
  onDrop,
  isDraggingOver,
}: {
  tile: InsightTile
  onRemove: (id: string) => void
  onDragStart: (id: string) => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (targetId: string) => void
  isDraggingOver: boolean
}) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(tile.id)}
      onDragOver={(e) => {
        e.preventDefault()
        onDragOver(e)
      }}
      onDrop={() => onDrop(tile.id)}
      className={cn(
        "group relative col-span-1 transition-opacity",
        isDraggingOver && "ring-2 ring-brand/40 ring-offset-1"
      )}
    >
      <Card className="flex min-h-0 flex-col gap-0 overflow-hidden bg-card py-0">
        <CardHeader className="gap-1 border-b border-border bg-muted px-5 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GripVertical
                className="size-4 cursor-grab text-muted-foreground/50 active:cursor-grabbing"
                aria-hidden="true"
              />
              <CardTitle className="text-[12px] font-semibold tracking-[0.07em] uppercase">
                {tile.title}
              </CardTitle>
            </div>
            <button
              type="button"
              aria-label="Remove tile"
              onClick={() => onRemove(tile.id)}
              className="flex size-6 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="max-h-40">
            <pre className="px-5 py-4 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-foreground">
              {tile.content}
            </pre>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [status, setStatus] = useState<RuleStatus>("pending")
  const [receiptOpen, setReceiptOpen] = useState(false)
  const [tiles, setTiles] = useState<InsightTile[]>([])
  const dragIdRef = useRef<string | null>(null)
  const [dragOverId, setDragOverId] = useState<string | null>(null)

  function addInsightTile(title: string, content: string) {
    setTiles((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, content },
    ])
  }

  function removeTile(id: string) {
    setTiles((prev) => prev.filter((t) => t.id !== id))
  }

  function handleDragStart(id: string) {
    dragIdRef.current = id
  }

  function handleDragOver(targetId: string) {
    setDragOverId(targetId)
  }

  function handleDrop(targetId: string) {
    const fromId = dragIdRef.current
    if (!fromId || fromId === targetId) {
      dragIdRef.current = null
      setDragOverId(null)
      return
    }
    setTiles((prev) => {
      const arr = [...prev]
      const fromIdx = arr.findIndex((t) => t.id === fromId)
      const toIdx = arr.findIndex((t) => t.id === targetId)
      const [item] = arr.splice(fromIdx, 1)
      arr.splice(toIdx, 0, item)
      return arr
    })
    dragIdRef.current = null
    setDragOverId(null)
  }

  return (
    <SectionNotesProvider>
      <main className="flex h-screen min-h-screen flex-col overflow-hidden bg-background">
        <HeaderBar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((v) => !v)}
        />

        {/* Body row: sidebar + three-zone grid */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <LeftSidebar open={sidebarOpen} />

          {/* Three-zone fixed row — fills available height, each card scrolls internally */}
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 p-6 lg:grid-cols-3 lg:overflow-hidden">
          <ZoneSourcePolicy />
          <ZoneContextCompiler />
          <ZoneRuleEngine
            status={status}
            onApprove={() => {
              setStatus("approved")
              setReceiptOpen(true)
            }}
            onOptOut={() => setStatus("manual")}
          />
        </div>{/* end three-zone grid */}
        </div>{/* end body row */}

        {/* Dynamic insight tiles workspace — scrollable row below the three zones */}
        {tiles.length > 0 && (
          <div
            className="grid shrink-0 grid-cols-1 gap-5 overflow-y-auto px-6 pb-4 pt-0 lg:grid-cols-3 lg:max-h-64 lg:px-8"
            onDragEnd={() => {
              dragIdRef.current = null
              setDragOverId(null)
            }}
          >
            {tiles.map((tile) => (
              <InsightTile
                key={tile.id}
                tile={tile}
                onRemove={removeTile}
                onDragStart={handleDragStart}
                onDragOver={() => handleDragOver(tile.id)}
                onDrop={handleDrop}
                isDraggingOver={dragOverId === tile.id}
              />
            ))}
          </div>
        )}

        <ZoneScratchpadDock
          ready={status === "approved"}
          onAddInsightTile={addInsightTile}
        />

        <Dialog open={receiptOpen} onOpenChange={setReceiptOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-success-soft">
                <CircleCheckBig
                  className="size-5 text-success"
                  aria-hidden="true"
                />
              </div>
              <DialogTitle className="text-base">
                Rule Set Successfully Pushed
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-relaxed">
                CPT 99214 logic is now live in the Cotiviti production claims
                editing engine.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted p-3 font-mono text-[12px]">
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Audit ID</span>
                <span className="font-semibold">#88491</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Policy</span>
                <span>POL-2027-NCD-220.5</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Citation Integrity</span>
                <span className="text-success">100%</span>
              </div>
            </div>
            <DialogFooter>
              <Button size="lg" onClick={() => setReceiptOpen(false)}>
                Close Audit Receipt
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </SectionNotesProvider>
  )
}
