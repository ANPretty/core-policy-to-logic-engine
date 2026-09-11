"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  ChevronDown,
  LayoutDashboard,
  Upload,
  Trash2,
  MoreVertical,
  FileText,
} from "lucide-react"

// ── Add Zone dropdown trigger ─────────────────────────────────────────────────
const addZoneOptions = [
  "From Pre-built Template",
  "AI-Generated from Policy",
  "Custom Zone",
]

// ── Demo document entry ───────────────────────────────────────────────────────
const DEMO_DOC = {
  id: "POL-2027-NCD-220.5",
  title: "Policy ID: POL-2027-NCD-220.5",
  subtitle: "Static Policy Reference • Jan 2027",
}

const docContextOptions = ["Edit", "Rename", "Move", "Delete"]

// ── Sidebar action button ─────────────────────────────────────────────────────
function SidebarButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType
  label: string
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[12.5px] font-medium text-white/75 transition-colors hover:bg-white/8 hover:text-white/95 text-left"
    >
      <Icon className="size-3.5 shrink-0 text-white/45" aria-hidden="true" />
      {label}
    </button>
  )
}

// ── Main sidebar ──────────────────────────────────────────────────────────────
export function LeftSidebar({ open }: { open: boolean }) {
  const [query, setQuery] = React.useState("")

  const filteredDoc =
    query.trim() === "" ||
    DEMO_DOC.title.toLowerCase().includes(query.toLowerCase())

  return (
    <aside
      aria-label="Left navigation sidebar"
      data-open={open}
      className={cn(
        "flex h-full shrink-0 flex-col overflow-hidden transition-all duration-300 ease-in-out",
        open ? "w-[260px]" : "w-0"
      )}
      style={{
        background: "#0D0B18",
        borderRight: open ? "1px solid rgba(255,255,255,0.07)" : "none",
      }}
    >
      {/* Inner wrapper preserves layout during collapse animation */}
      <div className="flex w-[260px] min-w-[260px] flex-col gap-0 overflow-y-auto overflow-x-hidden h-full">

        {/* ── Section: Dashboard actions ──────────────────────────────── */}
        <div className="flex flex-col gap-0.5 px-3 py-4">
          <p className="px-3 pb-2 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-white/30">
            Dashboard
          </p>
          <SidebarButton icon={LayoutDashboard} label="New Dashboard" />
          <SidebarButton icon={Upload} label="Import Dashboard" />
          <SidebarButton icon={Trash2} label="Clear Dashboard" />
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* ── Add Zone dropdown ───────────────────────────────────────── */}
        <div className="px-3 py-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              nativeButton={false}
              render={
                <div
                  className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-[12.5px] font-medium text-white/85 transition-colors hover:bg-white/8 select-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    boxShadow: "0 0 0 1px rgba(157,128,227,0.5)",
                  }}
                >
                  <span>Add Zone</span>
                  <ChevronDown className="size-3.5 text-white/50" aria-hidden="true" />
                </div>
              }
            />
            <DropdownMenuContent side="right" align="start" className="w-52">
              <DropdownMenuGroup>
                {addZoneOptions.map((opt) => (
                  <DropdownMenuItem key={opt} className="text-[13px]">
                    {opt}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Separator className="bg-white/[0.06]" />

        {/* ── Documents & Policies accordion ─────────────────────────── */}
        <div className="px-3 py-2">
          <Accordion type="single" collapsible defaultValue="docs">
            <AccordionItem
              value="docs"
              className="border-none"
            >
              <AccordionTrigger className="px-3 py-2 text-[12px] font-semibold tracking-[0.08em] uppercase text-white/55 hover:text-white/80 hover:no-underline [&>svg]:text-white/40">
                Documents &amp; Policies
              </AccordionTrigger>
              <AccordionContent className="pb-0">
                <div className="flex flex-col gap-0">

                  {/* Top toolbar group — search + ingest back-to-back */}
                  <div
                    className="mx-0 overflow-hidden rounded-md"
                    style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.1)" }}
                  >
                    {/* Search bar */}
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search policies & documents..."
                      className="w-full bg-white/5 px-3 py-2 text-[12px] text-white/80 placeholder:text-white/30 outline-none border-b border-white/[0.08]"
                      aria-label="Search policies and documents"
                    />
                    {/* Ingest bar */}
                    <button
                      type="button"
                      className="flex w-full items-center justify-center gap-2 bg-white/5 px-3 py-2 text-[12px] font-medium text-white/65 transition-colors hover:bg-white/10 hover:text-white/90"
                    >
                      Ingest / Upload
                    </button>
                  </div>

                  {/* Translucent divider */}
                  <div className="my-3 border-t border-white/10" />

                  {/* Document cache list */}
                  <div className="flex flex-col gap-1 pb-3">
                    {filteredDoc ? (
                      <div className="group flex items-center justify-between gap-2 rounded-md px-2 py-2.5 transition-colors hover:bg-white/6">
                        <div className="flex min-w-0 items-center gap-2">
                          <FileText
                            className="size-3.5 shrink-0 text-[#9D80E3]/70"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-medium text-white/80">
                              {DEMO_DOC.title}
                            </p>
                            <p className="truncate text-[10.5px] text-white/35">
                              {DEMO_DOC.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Three-dot context menu */}
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            nativeButton={false}
                            render={
                              <div
                                className="flex shrink-0 cursor-pointer items-center justify-center rounded p-1 text-white/35 opacity-0 transition-all hover:bg-white/10 hover:text-white/70 group-hover:opacity-100"
                                aria-label="Document options"
                              >
                                <MoreVertical className="size-3.5" aria-hidden="true" />
                              </div>
                            }
                          />
                          <DropdownMenuContent side="right" align="start" className="w-36">
                            <DropdownMenuGroup>
                              {docContextOptions.map((opt) => (
                                <DropdownMenuItem
                                  key={opt}
                                  className={cn(
                                    "text-[13px]",
                                    opt === "Delete" && "text-red-400/80"
                                  )}
                                >
                                  {opt}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ) : (
                      <p className="px-2 py-3 text-center text-[12px] text-white/30">
                        No matching documents found.
                      </p>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </aside>
  )
}
