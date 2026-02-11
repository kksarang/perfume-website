"use client"

import { cn } from "@/lib/utils"

interface NoteProps {
    type: "Top" | "Middle" | "Base"
    notes: string[]
}

export function FragranceNotes({ type, notes }: NoteProps) {
    return (
        <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-lg border border-gray-100">
            <h4 className="font-serif font-medium text-gold mb-2 uppercase tracking-wide text-xs">{type} Notes</h4>
            <div className="flex flex-wrap justify-center gap-2">
                {notes.map((note) => (
                    <span key={note} className="text-gray-800 text-sm font-medium bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
                        {note}
                    </span>
                ))}
            </div>
        </div>
    )
}
