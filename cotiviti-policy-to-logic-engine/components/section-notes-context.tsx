"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type SectionNote = {
  id: string
  zone: string
  text: string
  timestamp: string
}

type SectionNotesContextValue = {
  notes: SectionNote[]
  addNote: (zone: string, text: string) => void
}

const SectionNotesContext = createContext<SectionNotesContextValue>({
  notes: [],
  addNote: () => {},
})

export function SectionNotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<SectionNote[]>([])

  function addNote(zone: string, text: string) {
    if (!text.trim()) return
    setNotes((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        zone,
        text: text.trim(),
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ])
  }

  return (
    <SectionNotesContext.Provider value={{ notes, addNote }}>
      {children}
    </SectionNotesContext.Provider>
  )
}

export function useSectionNotes() {
  return useContext(SectionNotesContext)
}
