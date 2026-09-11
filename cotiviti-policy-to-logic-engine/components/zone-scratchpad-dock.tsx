"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useSectionNotes } from "@/components/section-notes-context"
import { cn } from "@/lib/utils"
import {
  Bot,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Maximize2,
  Mic,
  Minimize2,
  PenLine,
  PlusSquare,
  SendHorizonal,
  ShieldCheck,
  Signal,
  Sparkles,
  TriangleAlert,
} from "lucide-react"

type DockMode = "notes" | "ai"

// ── Pill toggle ──────────────────────────────────────────────────────────────
function ModeToggle({
  mode,
  onChange,
}: {
  mode: DockMode
  onChange: (m: DockMode) => void
}) {
  const base =
    "relative z-10 cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-colors select-none"
  const active = "bg-[#3B1D6E] text-white"
  const inactive = "text-muted-foreground hover:text-foreground"

  return (
    <div
      className="flex items-center rounded-full border border-border bg-muted p-0.5"
      role="group"
      aria-label="Dock mode"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === "notes"}
        onClick={() => onChange("notes")}
        className={cn(base, mode === "notes" ? active : inactive)}
      >
        Auditor Notes / Commentary
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === "ai"}
        onClick={() => onChange("ai")}
        className={cn(base, mode === "ai" ? active : inactive)}
      >
        AI Query Engine
      </button>
    </div>
  )
}

// ── Expanded notes panel (Mode A) ────────────────────────────────────────────
function ExpandedNotesPanel() {
  const { notes } = useSectionNotes()
  const [doc, setDoc] = useState("")

  return (
    <div className="flex min-h-0 flex-1 gap-4 overflow-hidden p-4">
      {/* Left — rich-text doc editor */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
        <div className="flex items-center gap-1 rounded-md border border-border bg-muted px-2 py-1.5">
          {(["B", "I", "•", "H2"] as const).map((tool) => (
            <button
              key={tool}
              type="button"
              className="rounded px-2 py-0.5 text-[12px] font-mono text-muted-foreground hover:bg-card hover:text-foreground"
              aria-label={tool}
            >
              {tool}
            </button>
          ))}
          <Separator orientation="vertical" className="mx-1 h-4" />
          <button
            type="button"
            className="rounded px-2 py-0.5 text-[12px] text-muted-foreground hover:bg-card hover:text-foreground"
          >
            Export Notes
          </button>
        </div>
        <Textarea
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
          placeholder="Draft your formal audit report here…"
          className="min-h-0 flex-1 resize-none bg-card text-[13px] leading-relaxed"
        />
      </div>

      {/* Right — section notes feed */}
      <div className="flex w-64 shrink-0 flex-col gap-3 overflow-hidden rounded-lg border border-border bg-muted p-3">
        <h4 className="text-[11px] font-semibold tracking-[0.07em] text-muted-foreground uppercase">
          Section Commentary Feed
        </h4>
        {notes.length === 0 ? (
          <p className="text-[12px] text-muted-foreground">
            No section notes yet. Use the speech-bubble icon on any zone card.
          </p>
        ) : (
          <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
            {notes.map((n) => (
              <div
                key={n.id}
                className="flex flex-col gap-1 rounded-md border border-border bg-card p-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="text-[10px] font-semibold"
                  >
                    {n.zone}
                  </Badge>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {n.timestamp}
                  </span>
                </div>
                <p className="text-[12px] leading-snug text-foreground">
                  {n.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Expanded AI panel (Mode B) ────────────────────────────────────────────────
function ExpandedAIPanel({ response }: { response: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
      <div className="flex items-center gap-2 text-[12px] font-semibold text-muted-foreground uppercase tracking-[0.07em]">
        <Sparkles className="size-3.5 text-[#9D80E3]" aria-hidden="true" />
        LLM Execution Output
      </div>

      <div className="rounded-lg border border-border bg-muted p-4 text-[13px] leading-relaxed font-mono whitespace-pre-wrap text-foreground">
        {response}
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-[11px] font-semibold tracking-[0.07em] text-muted-foreground uppercase">
          AST Validation Tree
        </h4>
        <div className="rounded-md border border-border bg-card p-3 font-mono text-[12px] leading-relaxed text-muted-foreground">
          {`RULE_NODE[CPT == 99214]\n  └─ AND_NODE\n       ├─ FACILITY[Inpatient] ✓ VERIFIED\n       └─ CAP_ASSERTION[$300] ← Clause 4B, Pg 4 Ln 12`}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-[11px] font-semibold tracking-[0.07em] text-muted-foreground uppercase">
          Execution Metadata
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Model", value: "Context Parser v4" },
            { label: "Latency", value: "1.24s" },
            { label: "Citations", value: "3 linked" },
          ].map((m) => (
            <div
              key={m.label}
              className="flex flex-col gap-0.5 rounded-md border border-border bg-card p-2.5"
            >
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
                {m.label}
              </span>
              <span className="font-mono text-[12px] font-semibold">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Main dock ──────────────────────────────────────────────────────────────────
const DEMO_RESPONSE = `Inpatient cap constraints for Clause 4B:

• Base cap: $300.00/encounter (revised from $400, Page 4 Line 12)
• Regional effective date: January 1, 2026 (Atlanta market)
• Cross-reference: Atlanta CMS regional adjustment rate = $298.50
• Delta: $1.50 under regional market floor — flagged for secondary review
• Recommendation: Apply $300 cap pending bulletin confirmation from CMS Region IV.`

export function ZoneScratchpadDock({
  ready,
  onAddInsightTile,
}: {
  ready: boolean
  onAddInsightTile: (title: string, content: string) => void
}) {
  const [mode, setMode] = useState<DockMode>("notes")
  const [expanded, setExpanded] = useState(false)
  const [textareaVisible, setTextareaVisible] = useState(true)
  const [notes, setNotes] = useState("")
  const [query, setQuery] = useState("")
  const [autoMode, setAutoMode] = useState(false)
  const [aiResponse, setAiResponse] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const SUGGESTION =
    "Extract inpatient cap constraints for Clause 4B and cross-reference with Atlanta regional market rates."

  function runQuery() {
    if (!query.trim()) return
    setAiResponse(DEMO_RESPONSE)
    setExpanded(true)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      if (mode === "ai") runQuery()
    }
  }

  const expandIcon = expanded ? (
    <Minimize2 className="size-4" aria-hidden="true" />
  ) : (
    <Maximize2 className="size-4" aria-hidden="true" />
  )

  return (
    <section
      aria-label="Analyst Scratchpad and Audit Dock"
      className={cn(
        "flex flex-col border-t border-border bg-card transition-all duration-300",
        expanded ? "h-[420px]" : "h-auto"
      )}
    >
      {/* Dock header */}
      <div className="flex items-center gap-4 px-6 py-3 lg:px-8">
        {/* Left — title + mode toggle (ends before mid-screen) */}
        <div className="flex min-w-0 items-center gap-3" style={{ maxWidth: "55%" }}>
          {/* Interactive title with chevron toggle for textarea visibility */}
          <button
            type="button"
            onClick={() => setTextareaVisible((v) => !v)}
            aria-label={textareaVisible ? "Hide textarea" : "Show textarea"}
            aria-expanded={textareaVisible}
            className="flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 transition-colors hover:bg-muted text-[12px] font-semibold tracking-[0.07em] text-muted-foreground uppercase whitespace-nowrap"
          >
            {textareaVisible ? (
              <ChevronDown className="size-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="size-4" aria-hidden="true" />
            )}
            Analyst Scratchpad &amp; Audit Dock
          </button>
          <ModeToggle mode={mode} onChange={setMode} />
        </div>

        {/* Right — metrics + expand */}
        <div className="ml-auto flex items-center gap-5">
          <div className="hidden items-center gap-5 sm:flex">
            <div className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#E60067]" aria-hidden="true" />
              <span className="font-mono text-[12px] font-semibold">8.0 hrs saved this week</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
              <span className="font-mono text-[12px] font-semibold text-success">100%</span>
              <span className="text-[11px] text-muted-foreground">citations</span>
            </div>
            <div className="flex items-center gap-1.5">
              {ready ? (
                <>
                  <Signal className="size-3.5 text-brand" aria-hidden="true" />
                  <span className="font-mono text-[12px] font-semibold">
                    Pushed to Production
                  </span>
                </>
              ) : (
                <>
                  <TriangleAlert className="size-3.5 text-red-600" aria-hidden="true" />
                  <span className="font-mono text-[12px] font-semibold text-red-600">
                    Push Blocked (1 Error)
                  </span>
                </>
              )}
            </div>
          </div>
          <Separator orientation="vertical" className="h-5" />
          <button
            type="button"
            aria-label={expanded ? "Collapse dock" : "Expand dock"}
            onClick={() => setExpanded((v) => !v)}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            {expandIcon}
          </button>
        </div>
      </div>

      {/* Expanded panel */}
      {expanded && (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden border-t border-border">
          {mode === "notes" ? (
            <ExpandedNotesPanel />
          ) : (
            <ExpandedAIPanel response={aiResponse ?? DEMO_RESPONSE} />
          )}

          {/* AI footer actions */}
          {mode === "ai" && aiResponse && (
            <div className="flex items-center gap-2 border-t border-border px-4 py-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigator.clipboard.writeText(aiResponse)}
              >
                <Copy data-icon="inline-start" className="size-3.5" />
                Copy Response
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  onAddInsightTile("Insight Tile: Regional Cap Analysis", aiResponse)
                  setExpanded(false)
                }}
              >
                <PlusSquare data-icon="inline-start" className="size-3.5" />
                + Add to Dashboard Workspace
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Collapsed input bar */}
      {!expanded && (
        <div className={cn("border-t border-border px-6 py-3 lg:px-8", !textareaVisible && "hidden")}>
          {/* Mode A: notes */}
          {mode === "notes" && (
            <div className="flex flex-col gap-3">
              {/* Non-editable system alert banner */}
              <div
                role="alert"
                className="rounded border border-red-200 bg-red-50 p-2 font-mono text-xs text-red-700"
              >
                SYSTEM ALERT: CPT 99214 is restricted to office/outpatient
                settings. Conflict detected with Facility == Inpatient rule
                logic.
              </div>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Type auditor notes or logic comments here (Sandboxed - No Data Bleed)."
                className="min-h-14 resize-none bg-muted text-[13px]"
                aria-label="Sandboxed analyst notes"
              />
            </div>
          )}

          {/* Mode B: AI query */}
          {mode === "ai" && (
            <div className="flex flex-col gap-2">
              {/* Suggestion chip */}
              <button
                type="button"
                onClick={() => setQuery(SUGGESTION)}
                className="self-start rounded-full border border-border bg-muted px-3 py-1 text-[12px] text-muted-foreground hover:border-brand/40 hover:bg-brand/5 hover:text-foreground transition-colors"
              >
                <Sparkles className="mr-1.5 inline size-3 text-[#9D80E3]" aria-hidden="true" />
                {SUGGESTION}
              </button>

              {/* Prompt input with inline buttons */}
              <div className="relative flex items-center">
                <Textarea
                  ref={textareaRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask AI engine to pull, cross-reference, or analyze policy logic..."
                  className="min-h-14 resize-none bg-muted pr-24 text-[13px]"
                  aria-label="AI query prompt"
                  rows={2}
                />
                {/* Inline action buttons */}
                <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={autoMode ? "Switch to manual mode" : "Switch to auto mode"}
                    onClick={() => setAutoMode((v) => !v)}
                    className={cn(
                      "rounded px-2 py-1 text-[11px] font-semibold transition-colors",
                      autoMode
                        ? "bg-[#3B1D6E] text-white"
                        : "bg-muted-foreground/15 text-muted-foreground hover:bg-muted-foreground/25"
                    )}
                  >
                    {autoMode ? "Auto" : "Manual"}
                  </button>
                  <button
                    type="button"
                    aria-label="Run AI query"
                    onClick={runQuery}
                    disabled={!query.trim()}
                    className="flex h-7 w-7 items-center justify-center rounded text-white transition-colors disabled:opacity-40"
                    style={{ backgroundColor: "#E60067" }}
                  >
                    <SendHorizonal className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
