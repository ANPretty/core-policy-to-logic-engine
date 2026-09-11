"use client"

import * as React from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, CircleUserRound, Menu } from "lucide-react"

/**
 * COTIVITI lettermark.
 * Font: Montserrat via --font-montserrat CSS variable injected in layout.tsx.
 * C  O(lavender)  T  I(pink)  V  I  T  I — all remaining letters white.
 */
function CotivitiWordmark() {
  const letters: { char: string; color: string }[] = [
    { char: "C", color: "#FFFFFF" },
    { char: "O", color: "#9D80E3" },
    { char: "T", color: "#FFFFFF" },
    { char: "I", color: "#E60067" }, // first I — hot pink
    { char: "V", color: "#FFFFFF" },
    { char: "I", color: "#FFFFFF" },
    { char: "T", color: "#FFFFFF" },
    { char: "I", color: "#FFFFFF" },
  ]

  return (
    <span
      className="select-none text-[17px] font-bold tracking-[0.18em] uppercase"
      style={{ fontFamily: "var(--font-montserrat, 'Montserrat', sans-serif)" }}
      aria-label="Cotiviti"
    >
      {letters.map((l, i) => (
        <span key={i} style={{ color: l.color }}>
          {l.char}
        </span>
      ))}
    </span>
  )
}

const layoutOptions = [
  "Regular Dashboard View",
  "Focus View (Single Zone)",
  "Split Screen View (Resizable)",
]

const sharePresets = [
  "Executive Summary",
  "Auditor / Technical",
  "Collaborator Access",
]

const exportOptions = [
  "Export AST Rule (JSON)",
  "Export Audit Trail (PDF)",
]

/**
 * Glassmorphism dropdown trigger.
 * Renders as a <div> — Base UI's DropdownMenuTrigger with nativeButton={false}
 * applies role="button" + keyboard/click handlers to the div itself.
 * 1px ombre border: Lavender → Hot Pink via box-shadow.
 */
function NavDropdownButton({
  label,
  ...props
}: React.ComponentProps<"div"> & { label: string }) {
  return (
    <div
      {...props}
      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-1 text-[12px] font-medium text-white/85 backdrop-blur-sm transition-colors hover:bg-white/10 select-none"
      style={{
        background: "rgba(255,255,255,0.05)",
        boxShadow:
          "0 0 0 1px rgba(157,128,227,0.8), inset 0 0 0 0 transparent",
        outline: "none",
      }}
    >
      <span>{label}</span>
      <ChevronDown className="size-3 text-white/60" aria-hidden="true" />
    </div>
  )
}

export function HeaderBar({
  onToggleSidebar,
  sidebarOpen,
}: {
  onToggleSidebar?: () => void
  sidebarOpen?: boolean
}) {
  return (
    /*
     * Gradient background: Deep Royal Purple → Dark Slate Navy (left→right).
     * Bottom border: 2px gradient stripe absolutely positioned at the exact bottom.
     * The container has position:relative so the absolute border sits flush.
     */
    <div
      style={{
        background: "linear-gradient(90deg, #1E0A3C 0%, #0D0B18 100%)",
        position: "relative",
      }}
    >
      {/* 2px gradient bottom border — flush at exact bottom boundary */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, #E60067 0%, #9D80E3 100%)",
          pointerEvents: "none",
        }}
      />

      <header className="flex items-center justify-between gap-4 px-4 py-3 lg:px-6">
        {/* Left — hamburger + wordmark + module label */}
        <div className="flex shrink-0 items-center gap-3">
          {/* Hamburger toggle */}
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={sidebarOpen}
            className="flex items-center justify-center rounded-md p-1.5 text-white/55 transition-colors hover:bg-white/10 hover:text-white/90"
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>
          <CotivitiWordmark />
          <span aria-hidden="true" className="h-5 w-px bg-white/15" />
          <p className="text-[12.5px] font-medium text-white/55">
            Policy-to-Logic Engine{" "}
            <span className="text-white/35">(HITL Workspace Suite)</span>
          </p>
        </div>

        {/* Center — open space intentional */}
        <div className="flex-1" />

        {/* Right — analyst label + user icon + stacked nav dropdowns */}
        <div className="flex shrink-0 items-center gap-5">
          <div className="flex items-center gap-2 text-[13px]">
            {/* User Icon Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                nativeButton={false}
                render={
                  <div className="rounded-full p-1 transition-colors hover:bg-white/10 cursor-pointer">
                    <CircleUserRound className="size-4 text-[#9D80E3]" aria-hidden="true" />
                  </div>
                }
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuItem className="text-[13px]">
                    User Settings & Preferences
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-[13px]">
                    Audit Log & Activity History
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem className="text-[13px] text-red-400/80">
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <span className="font-medium text-white/90">Arianna Pretty</span>
            <span className="text-white/45">(Lead Systems Architect)</span>
          </div>

          <span aria-hidden="true" className="h-5 w-px bg-white/15" />

          {/* Stacked dropdown container */}
          <div className="flex flex-col gap-1.5">
            {/* Top: Layout View */}
            <DropdownMenu>
              {/* nativeButton={false} suppresses Base UI's native-button check since
                  NavDropdownButton renders its own styled <button> element */}
              <DropdownMenuTrigger
                nativeButton={false}
                render={<NavDropdownButton label="Layout View" />}
              />
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-[11px] tracking-wide uppercase">
                    Workspace layout
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {layoutOptions.map((opt) => (
                    <DropdownMenuItem key={opt} className="text-[13px]">
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Bottom: Export & Share */}
            <DropdownMenu>
              <DropdownMenuTrigger
                nativeButton={false}
                render={<NavDropdownButton label="Export & Share" />}
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-[11px] tracking-wide uppercase">
                    Share presets
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {sharePresets.map((opt) => (
                    <DropdownMenuItem key={opt} className="text-[13px]">
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-[11px] tracking-wide uppercase">
                    Export options
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {exportOptions.map((opt) => (
                    <DropdownMenuItem key={opt} className="text-[13px]">
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
    </div>
  )
}
