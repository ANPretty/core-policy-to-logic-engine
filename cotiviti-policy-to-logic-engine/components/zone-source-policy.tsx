"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { SectionNoteButton } from "@/components/section-note-button"
import { FileText, Info, TriangleAlert } from "lucide-react"

export function ZoneSourcePolicy() {
  return (
    <Card className="flex min-h-0 flex-col gap-0 overflow-hidden bg-card py-0">
      <CardHeader className="gap-1 border-b border-border bg-muted px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-[13px] font-semibold tracking-[0.08em] uppercase">
              Source Policy
            </CardTitle>
          </div>
          <SectionNoteButton zone="Source Policy" />
        </div>
        <p className="font-mono text-[12px] text-muted-foreground">
          Policy ID: POL-2027-NCD-220.5
        </p>
      </CardHeader>

      <CardContent className="flex min-h-0 flex-1 flex-col p-0">
        <ScrollArea className="min-h-0 flex-1">
          <div className="flex flex-col gap-5 px-5 py-5 text-[13px] leading-relaxed text-foreground">
            <section className="flex flex-col gap-2">
              <h3 className="text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                Section 3 — Inpatient Reimbursement
              </h3>
              <p>
                Reimbursement for inpatient evaluation and management services
                billed under CPT 99214 shall be limited to the facility rate
                schedule in effect at the time of service.
              </p>
              <p className="rounded-md border border-danger/25 bg-danger-soft px-3 py-2">
                <span className="line-through decoration-danger/70 decoration-2">
                  The maximum allowable daily rate for inpatient services is
                  $400.00 per encounter.
                </span>
                <span className="mt-1.5 block font-mono text-[11px] font-semibold text-danger">
                  DEPRECATED — Page 4, Line 09
                </span>
              </p>
              <p className="rounded-md border border-success/25 bg-success-soft px-3 py-2">
                The revised maximum allowable cap for inpatient services is
                $300.00 per encounter.
                <span className="mt-1.5 block font-mono text-[11px] font-semibold text-success">
                  ADDED — Page 4, Line 12
                </span>
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                Clause 4B — Regional Adjustment
              </h3>
              <p className="rounded-md border border-warning/30 bg-warning-soft px-3 py-2">
                Facilities within the Atlanta regional market shall apply the
                revised cap effective for all dates of service on or after
                January 1, 2027.
                <span className="mt-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-warning">
                  <TriangleAlert className="size-3.5" aria-hidden="true" />
                  Context Memory Boundary Flag
                </span>
              </p>
              <p>
                Providers outside the designated regional market retain the
                statewide schedule until superseded by a subsequent bulletin.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                Clause 8A — Documentation
              </h3>
              <p>
                Claims submitted without a supporting facility designation code
                shall be suspended pending documentation review. Appeals must be
                filed within thirty (30) calendar days of remittance.
              </p>
              <p className="text-muted-foreground">
                Nothing in this section shall be construed to modify the
                coordination-of-benefits hierarchy defined in Section 7.
              </p>
            </section>
          </div>
        </ScrollArea>

        <div className="flex items-center justify-between gap-2 border-t border-border bg-muted px-5 py-3">
          {/* Badge — Title Case + info popover */}
          <div className="flex items-center gap-1.5">
            <Badge variant="secondary" className="text-[11px]">
              Static Policy Reference
            </Badge>
            <Popover>
              <PopoverTrigger
                nativeButton={false}
                render={
                  <button
                    type="button"
                    aria-label="Document metadata"
                    className="flex items-center justify-center rounded text-muted-foreground/60 transition-colors hover:text-foreground"
                  >
                    <Info className="size-3.5" aria-hidden="true" />
                  </button>
                }
              />
              <PopoverContent side="top" align="start" className="w-64 p-0">
                <div className="px-4 py-3">
                  <p className="text-[12px] font-semibold text-foreground">
                    Document Metadata
                  </p>
                </div>
                <Separator />
                <div className="flex flex-col gap-2 px-4 py-3 font-mono text-[11.5px]">
                  {[
                    ["Policy ID", "POL-2027-NCD-220.5"],
                    ["Effective Date", "Jan 2027"],
                    ["Source", "Corporate CMS"],
                    ["Status", "Locked"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3">
                      <span className="text-muted-foreground">{k}</span>
                      <span className="font-medium text-foreground">{v}</span>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <Badge variant="secondary" className="font-mono text-[11px]">
            14 pages parsed
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
