'use client'

import { cn } from '@/lib/utils'
import type { FleetVehicle } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Navigation,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'

interface FleetCardProps {
  vehicle: FleetVehicle
  onClick?: () => void
  isSelected?: boolean
}

const statusStyles = {
  'on-route': {
    badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    icon: 'text-emerald-400',
    bg: 'bg-emerald-500',
  },
  delayed: {
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    icon: 'text-amber-400',
    bg: 'bg-amber-500',
  },
  'off-route': {
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
    icon: 'text-red-400',
    bg: 'bg-red-500',
  },
  idle: {
    badge: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30',
    icon: 'text-zinc-400',
    bg: 'bg-zinc-500',
  },
  returning: {
    badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    icon: 'text-blue-400',
    bg: 'bg-blue-500',
  },
}

const statusLabels = {
  'on-route': 'On Route',
  delayed: 'Delayed',
  'off-route': 'Off Route',
  idle: 'Idle',
  returning: 'Returning',
}

export function FleetCard({ vehicle, onClick, isSelected }: FleetCardProps) {
  const styles = statusStyles[vehicle.status]
  const progress = (vehicle.stopsCompleted / (vehicle.stopsCompleted + vehicle.stopsRemaining)) * 100

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full rounded-xl border p-4 text-left transition-all hover:bg-zinc-800/30',
        isSelected
          ? 'border-emerald-500/50 bg-emerald-500/5'
          : 'border-zinc-800 bg-zinc-900/50'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg',
              styles.bg + '/20'
            )}
          >
            <Navigation className={cn('h-5 w-5', styles.icon)} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{vehicle.vehicleId}</span>
              <Badge variant="outline" className={cn('text-xs', styles.badge)}>
                {statusLabels[vehicle.status]}
              </Badge>
            </div>
            <p className="text-sm text-zinc-400">{vehicle.driverName}</p>
          </div>
        </div>
        {vehicle.status === 'off-route' && (
          <AlertTriangle className="h-5 w-5 text-red-400" />
        )}
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-400">Route Progress</span>
          <span className="font-medium text-white">
            {vehicle.stopsCompleted}/{vehicle.stopsCompleted + vehicle.stopsRemaining} stops
          </span>
        </div>
        <Progress value={progress} className="mt-2 h-1.5 bg-zinc-800" />
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div>
          <div className="flex items-center gap-1 text-zinc-500">
            <Clock className="h-3 w-3" />
            <span className="text-xs">Delay</span>
          </div>
          <div className="mt-0.5 flex items-center gap-1">
            {vehicle.averageDelay > 0 ? (
              <>
                <TrendingDown className="h-3 w-3 text-red-400" />
                <span className="font-medium text-red-400">+{vehicle.averageDelay}m</span>
              </>
            ) : vehicle.averageDelay < 0 ? (
              <>
                <TrendingUp className="h-3 w-3 text-emerald-400" />
                <span className="font-medium text-emerald-400">{vehicle.averageDelay}m</span>
              </>
            ) : (
              <span className="font-medium text-zinc-300">On time</span>
            )}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1 text-zinc-500">
            <CheckCircle2 className="h-3 w-3" />
            <span className="text-xs">Adherence</span>
          </div>
          <p
            className={cn(
              'mt-0.5 font-medium',
              vehicle.routeAdherence >= 90
                ? 'text-emerald-400'
                : vehicle.routeAdherence >= 80
                  ? 'text-amber-400'
                  : 'text-red-400'
            )}
          >
            {vehicle.routeAdherence}%
          </p>
        </div>
        <div>
          <div className="flex items-center gap-1 text-zinc-500">
            <AlertTriangle className="h-3 w-3" />
            <span className="text-xs">Next Risk</span>
          </div>
          <p
            className={cn(
              'mt-0.5 font-medium',
              vehicle.nextStopRisk >= 70
                ? 'text-red-400'
                : vehicle.nextStopRisk >= 40
                  ? 'text-amber-400'
                  : 'text-emerald-400'
            )}
          >
            {vehicle.nextStopRisk}%
          </p>
        </div>
      </div>

      {/* Next Stop */}
      <div className="mt-4 flex items-center gap-2 rounded-lg bg-zinc-800/50 p-2">
        <MapPin className="h-4 w-4 shrink-0 text-zinc-500" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-zinc-400">Next: {vehicle.nextStop}</p>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-500">Planned: {vehicle.plannedEta}</span>
            <span className={vehicle.actualEta !== vehicle.plannedEta ? 'text-amber-400' : 'text-emerald-400'}>
              Actual: {vehicle.actualEta}
            </span>
          </div>
        </div>
      </div>
    </button>
  )
}
