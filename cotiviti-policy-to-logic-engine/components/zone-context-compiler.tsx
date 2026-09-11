import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SectionNoteButton } from "@/components/section-note-button"
import { ArrowRight, CircleCheckBig, Info, Link2, Sparkles } from "lucide-react"

export function ZoneContextCompiler() {
  return (
    <Card className="flex min-h-0 flex-col gap-0 overflow-hidden bg-card py-0">
      <CardHeader className="gap-1 border-b border-border bg-muted px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-[13px] font-semibold tracking-[0.08em] uppercase">
              Context &amp; Citation Compiler
            </CardTitle>
          </div>
          <SectionNoteButton zone="Context & Citation Compiler" />
        </div>
        <p className="font-mono text-[12px] text-muted-foreground">
          LLM Context Parser v4
        </p>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5">
        {/* Confidence */}
        <div className="flex flex-col gap-3 rounded-lg border border-warning/30 bg-warning-soft p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-2xl font-semibold tracking-tight text-foreground">
              88% Confidence
            </span>
            <Badge className="border-warning/30 bg-card text-warning">
              Human Review Required
            </Badge>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-card"
            role="img"
            aria-label="Model confidence: 88 percent"
          >
            <div className="h-full w-[88%] rounded-full bg-warning" />
          </div>
        </div>

        {/* Context explanation */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            Context Explanation
          </h3>
          <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[13px]">
              <span className="rounded border border-danger/25 bg-danger-soft px-2 py-1 text-danger line-through">
                $400 Daily Rate
              </span>
              <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
              <span className="rounded border border-success/25 bg-success-soft px-2 py-1 font-semibold text-success">
                $300 Revised Cap
              </span>
            </div>
            <Separator />
            <p className="flex gap-2 text-[13px] leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden="true" />
              <span>
                <span className="font-semibold text-foreground">Reason: </span>
                Updated based on Atlanta regional guidelines (Clause 4B).
              </span>
            </p>
          </div>
        </div>

        {/* Citation validation */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            Real-Time Citation Validation
          </h3>
          <div className="flex flex-col gap-3 rounded-lg border border-success/25 bg-success-soft p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <Link2 className="size-4 text-success" aria-hidden="true" />
                Source Link
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[12px] font-semibold text-success">
                Page 4, Line 12
                <span className="rounded bg-card px-1.5 py-0.5">VERIFIED</span>
              </span>
            </div>
            <Separator className="bg-success/15" />
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-[13px] text-muted-foreground">
                <CircleCheckBig className="size-4 text-success" aria-hidden="true" />
                Collision Status
              </span>
              <span className="font-mono text-[12px] font-semibold text-success">
                No Conflicts
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
