"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SectionNoteButton } from "@/components/section-note-button"
import { CircleCheckBig, PencilLine, Terminal } from "lucide-react"

export type RuleStatus = "pending" | "approved" | "manual"

const statusMap: Record<RuleStatus, { label: string; className: string }> = {
  pending: {
    label: "Validation Failed / Code Mismatch",
    className: "bg-amber-50 text-amber-800 border border-amber-200",
  },
  approved: {
    label: "Approved & Pushed",
    className: "border-success/30 bg-success-soft text-success",
  },
  manual: {
    label: "Manual Edit — Opted Out",
    className: "border-border bg-muted text-muted-foreground",
  },
}

export function ZoneRuleEngine({
  status,
  onApprove,
  onOptOut,
}: {
  status: RuleStatus
  onApprove: () => void
  onOptOut: () => void
}) {
  const badge = statusMap[status]

  return (
    <Card className="flex min-h-0 flex-col gap-0 overflow-hidden bg-card py-0">
      <CardHeader className="gap-1 border-b border-border bg-muted px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-[13px] font-semibold tracking-[0.08em] uppercase">
              Executable Claims Rule Engine
            </CardTitle>
          </div>
          <SectionNoteButton zone="Executable Claims Rule Engine" />
        </div>
        <p className="font-mono text-[12px] text-muted-foreground">
          Target: Cotiviti Active Claims Engine
        </p>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5">
        <div className="flex flex-col gap-4 rounded-lg border border-border p-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Code
            </span>
            <span className="font-mono text-lg font-semibold tracking-tight">
              CPT 99214
            </span>
          </div>

          <Separator />

          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Rule Logic
            </span>
            <code className="block rounded-md border border-border bg-muted px-3 py-2.5 font-mono text-[12px] leading-relaxed break-words whitespace-pre-wrap">
              {'IF CPT == 99214 AND Facility == Inpatient AND Market == "Atlanta" THEN Cap = 300 ELSE Cap = 400'}
            </code>
          </div>

          <Separator />

          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
              Status
            </span>
            <Badge className={badge.className}>{badge.label}</Badge>
          </div>
        </div>

        {status === "approved" ? (
          <div className="flex items-start gap-2.5 rounded-lg border border-success/25 bg-success-soft p-4 text-[13px] leading-relaxed">
            <CircleCheckBig
              className="mt-0.5 size-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <span className="text-muted-foreground">
              <span className="font-semibold text-success">
                Logic pushed successfully.
              </span>{" "}
              Audit receipt #88491 recorded with full citation lineage.
            </span>
          </div>
        ) : null}

        <div className="mt-auto flex flex-col gap-2.5">
          {/* Disabled — blocked pending mismatch resolution */}
          <Button
            size="lg"
            className="w-full cursor-not-allowed bg-slate-200 font-bold text-slate-600 hover:bg-slate-200"
            disabled
          >
            Fix Mismatch to Enable Push
          </Button>
          {/* Primary next step — matches active "Auditor Notes / Commentary" tab purple */}
          <Button
            size="lg"
            className="w-full font-bold text-white hover:opacity-90"
            style={{ backgroundColor: "#3B1D6E", borderColor: "#3B1D6E" }}
            onClick={onOptOut}
          >
            <PencilLine data-icon="inline-start" />
            Opt Out / Manual Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
