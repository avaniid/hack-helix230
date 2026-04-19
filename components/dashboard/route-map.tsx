'use client'

import { cn } from '@/lib/utils'
import type { DeliveryStop, FleetVehicle, RouteMode } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Navigation, Layers, ZoomIn, ZoomOut, Maximize2, MapPin, Truck, ArrowUp, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface RouteMapProps {
  stops: DeliveryStop[]
  vehicles: FleetVehicle[]
  mode: RouteMode
  selectedStopId?: string
  onStopClick: (stopId: string) => void
  className?: string
}

// Predefined positions for a left-to-right route flow
const stopPositions = [
  { x: 8, y: 45 },   // 1 - Brooklyn Hub (start)
  { x: 20, y: 58 },  // 2
  { x: 28, y: 35 },  // 3
  { x: 38, y: 70 },  // 4
  { x: 42, y: 30 },  // 5
  { x: 55, y: 55 },  // 6
  { x: 62, y: 75 },  // 7
  { x: 72, y: 40 },  // 8
  { x: 8, y: 80 },   // 9 (high risk, bottom left)
]

// Optimized route reorders stops for efficiency
const optimizedOrder = [0, 4, 1, 2, 5, 3, 6, 7, 8]

export function RouteMap({
  stops,
  vehicles,
  mode,
  selectedStopId,
  onStopClick,
  className,
}: RouteMapProps) {
  const getRiskColor = (probability: number) => {
    if (probability >= 0.7) return { bg: 'bg-red-500', stroke: '#ef4444', ring: 'ring-red-500/30' }
    if (probability >= 0.5) return { bg: 'bg-amber-500', stroke: '#f59e0b', ring: 'ring-amber-500/30' }
    if (probability >= 0.3) return { bg: 'bg-yellow-500', stroke: '#eab308', ring: 'ring-yellow-500/30' }
    return { bg: 'bg-emerald-500', stroke: '#10b981', ring: 'ring-emerald-500/30' }
  }

  const getSequenceLabel = (original: number, optimized: number) => {
    if (original === optimized) return null
    return original > optimized ? 'Earlier' : 'Later'
  }

  // Generate smooth curve path through points
  const generateCurvePath = (points: { x: number; y: number }[]) => {
    if (points.length < 2) return ''
    
    let path = `M ${points[0].x} ${points[0].y}`
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const cpx1 = prev.x + (curr.x - prev.x) * 0.5
      const cpy1 = prev.y
      const cpx2 = prev.x + (curr.x - prev.x) * 0.5
      const cpy2 = curr.y
      path += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${curr.x} ${curr.y}`
    }
    
    return path
  }

  // Get positions for the normal route (sequential order)
  const normalRoutePoints = stops.slice(0, 9).map((_, i) => ({
    x: stopPositions[i]?.x ?? 50,
    y: stopPositions[i]?.y ?? 50,
  }))

  // Get positions for the optimized route (reordered)
  const optimizedRoutePoints = optimizedOrder.map(idx => ({
    x: stopPositions[idx]?.x ?? 50,
    y: stopPositions[idx]?.y ?? 50,
  }))

  // Active vehicle for display
  const activeVehicle = vehicles.find(v => v.status === 'on-route') || vehicles[0]

  return (
    <div className={cn('relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950', className)}>
      {/* Grid background */}
      <div className="absolute inset-0 opacity-30">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#27272a" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Route paths SVG */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Normal/Original route - dashed gray line */}
        {(mode === 'normal' || mode === 'delta') && (
          <path
            d={generateCurvePath(normalRoutePoints)}
            fill="none"
            stroke="#52525b"
            strokeWidth="0.4"
            strokeDasharray="1.5 1"
            className="opacity-70"
          />
        )}
        
        {/* Optimized route - solid green line */}
        {(mode === 'optimized' || mode === 'delta') && (
          <path
            d={generateCurvePath(optimizedRoutePoints)}
            fill="none"
            stroke="#10b981"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>

      {/* Stop markers */}
      <div className="absolute inset-0">
        {stops.slice(0, 9).map((stop, index) => {
          const pos = stopPositions[index]
          if (!pos) return null
          
          const isSelected = selectedStopId === stop.id
          const riskColors = getRiskColor(stop.failureProbability)
          const sequenceLabel = mode === 'delta' ? getSequenceLabel(stop.originalSequence, stop.optimizedSequence) : null
          const isHub = index === 0

          return (
            <button
              key={stop.id}
              onClick={() => onStopClick(stop.id)}
              className={cn(
                'absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-all duration-200 hover:scale-110 hover:z-20',
                isSelected && 'scale-110 z-20'
              )}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              {/* Stop marker */}
              {isHub ? (
                <div className="relative">
                  <div className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-xl border-2 border-emerald-500 bg-zinc-900 shadow-lg shadow-emerald-500/20',
                    isSelected && 'ring-2 ring-emerald-400/50'
                  )}>
                    <MapPin className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-black">
                    {stop.stopNumber}
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold text-white shadow-lg transition-all',
                      riskColors.bg,
                      isSelected ? `border-white ring-2 ${riskColors.ring}` : 'border-transparent'
                    )}
                  >
                    {mode === 'delta' ? stop.optimizedSequence : stop.stopNumber}
                  </div>
                </div>
              )}

              {/* Sequence change label */}
              {mode === 'delta' && sequenceLabel && !isHub && (
                <div className={cn(
                  'mt-1 flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-medium',
                  sequenceLabel === 'Earlier' 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : 'bg-amber-500/20 text-amber-400'
                )}>
                  {sequenceLabel === 'Earlier' ? (
                    <ArrowUp className="h-2.5 w-2.5" />
                  ) : (
                    <ArrowDown className="h-2.5 w-2.5" />
                  )}
                  {sequenceLabel}
                </div>
              )}

              {/* Hub label */}
              {isHub && (
                <span className="mt-1 whitespace-nowrap text-[10px] font-medium text-zinc-400">
                  Brooklyn Hub
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Delta View KPI Cards - Top */}
      {mode === 'delta' && (
        <div className="absolute left-4 right-4 top-4 grid grid-cols-4 gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-zinc-900/90 px-3 py-2 backdrop-blur-sm">
            <ArrowDown className="h-4 w-4 text-emerald-400" />
            <div>
              <div className="text-xs text-zinc-400">Risk Reduced</div>
              <div className="text-lg font-bold text-emerald-400">-23%</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-zinc-900/90 px-3 py-2 backdrop-blur-sm">
            <div className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/50">
              <span className="text-[10px] text-emerald-400">✓</span>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Failures Avoided</div>
              <div className="text-lg font-bold text-white">4</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-zinc-900/90 px-3 py-2 backdrop-blur-sm">
            <div className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500/50">
              <span className="text-[10px] text-emerald-400">⏱</span>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Time Saved</div>
              <div className="text-lg font-bold text-emerald-400">18 min</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-zinc-900/90 px-3 py-2 backdrop-blur-sm">
            <Navigation className="h-4 w-4 text-amber-400" />
            <div>
              <div className="text-xs text-zinc-400">Extra Distance</div>
              <div className="text-lg font-bold text-amber-400">+2.4 mi</div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-2 rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 text-xs backdrop-blur-sm">
        <div className="font-medium text-zinc-300">Legend</div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-emerald-500" />
          <span className="text-zinc-400">Low Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="text-zinc-400">Medium Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <span className="text-zinc-400">High Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500">
            <Truck className="h-3 w-3 text-white" />
          </div>
          <span className="text-zinc-400">Active Vehicle</span>
        </div>
      </div>

      {/* Driver Info Card */}
      {activeVehicle && (
        <div className="absolute bottom-4 right-4 flex items-center gap-4 rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
              <Truck className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white">{activeVehicle.driver}</span>
                <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0">
                  In Transit
                </Badge>
              </div>
              <span className="text-xs text-zinc-500">{activeVehicle.vehicleId}</span>
            </div>
          </div>
          <div className="flex items-center gap-6 text-center">
            <div>
              <div className="text-lg font-bold text-white">{activeVehicle.completedStops}</div>
              <div className="text-[10px] text-zinc-500">Completed</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">{activeVehicle.remainingStops}</div>
              <div className="text-[10px] text-zinc-500">Remaining</div>
            </div>
            <div>
              <div className={cn(
                'text-lg font-bold',
                activeVehicle.delay > 0 ? 'text-amber-400' : 'text-emerald-400'
              )}>
                {activeVehicle.delay > 0 ? `+${activeVehicle.delay}m` : 'On Time'}
              </div>
              <div className="text-[10px] text-zinc-500">Delay</div>
            </div>
          </div>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute right-4 top-4 flex items-center gap-1">
        {mode !== 'delta' && (
          <>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-zinc-800">
              <Layers className="h-4 w-4 text-zinc-400" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-zinc-800">
              <ZoomIn className="h-4 w-4 text-zinc-400" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-zinc-800">
              <ZoomOut className="h-4 w-4 text-zinc-400" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-zinc-900/80 hover:bg-zinc-800">
              <Maximize2 className="h-4 w-4 text-zinc-400" />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
