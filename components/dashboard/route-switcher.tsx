'use client'

import { cn } from '@/lib/utils'
import type { RouteMode } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Layers, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'

interface RouteSwitcherProps {
  activeMode: RouteMode
  onModeChange: (mode: RouteMode) => void
}

const modes: { id: RouteMode; label: string }[] = [
  { id: 'normal', label: 'Normal Route' },
  { id: 'optimized', label: 'Optimized Route' },
  { id: 'delta', label: 'Delta View' },
]

export function RouteSwitcher({ activeMode, onModeChange }: RouteSwitcherProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/80 p-1">
        {modes.map(mode => (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={cn(
              'rounded-md px-4 py-2 text-sm font-medium transition-all',
              activeMode === mode.id
                ? 'bg-emerald-500 text-black shadow-sm'
                : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
            )}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200">
          <Layers className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200">
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
