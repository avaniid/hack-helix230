'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { DeliveryStop } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  AlertTriangle,
  Phone,
  Cloud,
  MapPin,
  ArrowUpDown,
  Clock,
  ChevronRight,
} from 'lucide-react'

interface DeliveryQueueProps {
  stops: DeliveryStop[]
  selectedStopId?: string
  onStopSelect: (stopId: string) => void
}

type FilterType = 'all' | 'high-risk' | 'needs-contact' | 'weather-affected' | 'address-issue' | 'reordered'
type SortType = 'risk' | 'eta' | 'optimized' | 'sla'

const filters: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'high-risk', label: 'High Risk' },
  { id: 'needs-contact', label: 'Needs Contact' },
  { id: 'weather-affected', label: 'Weather' },
  { id: 'address-issue', label: 'Address Issue' },
  { id: 'reordered', label: 'Reordered' },
]

export function DeliveryQueue({ stops, selectedStopId, onStopSelect }: DeliveryQueueProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const [sortBy, setSortBy] = useState<SortType>('risk')

  const filteredStops = stops.filter(stop => {
    switch (activeFilter) {
      case 'high-risk':
        return stop.failureProbability >= 0.6
      case 'needs-contact':
        return stop.needsContact
      case 'weather-affected':
        return stop.weatherAffected
      case 'address-issue':
        return stop.addressIssue
      case 'reordered':
        return stop.isReordered
      default:
        return true
    }
  })

  const sortedStops = [...filteredStops].sort((a, b) => {
    switch (sortBy) {
      case 'risk':
        return b.failureProbability - a.failureProbability
      case 'eta':
        return a.etaMinutes - b.etaMinutes
      case 'optimized':
        return a.optimizedSequence - b.optimizedSequence
      case 'sla':
        return a.etaMinutes - b.etaMinutes
      default:
        return 0
    }
  })

  const getRiskBadge = (probability: number) => {
    if (probability >= 0.7) {
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Critical</Badge>
    }
    if (probability >= 0.5) {
      return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">High</Badge>
    }
    if (probability >= 0.3) {
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Medium</Badge>
    }
    return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Low</Badge>
  }

  return (
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50">
      {/* Header */}
      <div className="border-b border-zinc-800 p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Smart Delivery Queue</h3>
          <Badge variant="outline" className="border-zinc-700 text-zinc-400">
            {sortedStops.length} stops
          </Badge>
        </div>

        {/* Filters */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                'rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                activeFilter === filter.id
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="mt-3">
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortType)}>
            <SelectTrigger className="h-8 w-full border-zinc-800 bg-zinc-800/50 text-xs text-zinc-300">
              <ArrowUpDown className="mr-2 h-3 w-3" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-zinc-800 bg-zinc-900">
              <SelectItem value="risk" className="text-xs text-zinc-300">Highest Risk First</SelectItem>
              <SelectItem value="eta" className="text-xs text-zinc-300">ETA First</SelectItem>
              <SelectItem value="optimized" className="text-xs text-zinc-300">Optimized Order</SelectItem>
              <SelectItem value="sla" className="text-xs text-zinc-300">SLA Priority</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Queue List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {sortedStops.map(stop => (
            <button
              key={stop.id}
              onClick={() => onStopSelect(stop.id)}
              className={cn(
                'mb-2 w-full rounded-lg border p-3 text-left transition-all hover:bg-zinc-800/50',
                selectedStopId === stop.id
                  ? 'border-emerald-500/50 bg-emerald-500/5'
                  : 'border-zinc-800 bg-zinc-900/30'
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
                      stop.failureProbability >= 0.7
                        ? 'bg-red-500'
                        : stop.failureProbability >= 0.5
                          ? 'bg-amber-500'
                          : stop.failureProbability >= 0.3
                            ? 'bg-yellow-500'
                            : 'bg-emerald-500'
                    )}
                  >
                    {stop.optimizedSequence}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{stop.customerName}</p>
                    <p className="truncate text-xs text-zinc-500">{stop.shortAddress}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-600" />
              </div>

              <div className="mt-2 flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1 text-zinc-400">
                  <Clock className="h-3 w-3" />
                  <span>{stop.eta}</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <span className="font-medium text-amber-400">
                    {Math.round(stop.failureProbability * 100)}%
                  </span>
                  <span>risk</span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {getRiskBadge(stop.failureProbability)}
                {stop.needsContact && (
                  <Badge variant="outline" className="gap-1 border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs py-0">
                    <Phone className="h-2.5 w-2.5" />
                    Contact
                  </Badge>
                )}
                {stop.weatherAffected && (
                  <Badge variant="outline" className="gap-1 border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs py-0">
                    <Cloud className="h-2.5 w-2.5" />
                    Weather
                  </Badge>
                )}
                {stop.addressIssue && (
                  <Badge variant="outline" className="gap-1 border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs py-0">
                    <MapPin className="h-2.5 w-2.5" />
                    Address
                  </Badge>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-zinc-500">
                  #{stop.originalSequence} → #{stop.optimizedSequence}
                </span>
                <span className="text-emerald-400">{stop.suggestedAction}</span>
              </div>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
