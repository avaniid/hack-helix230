'use client'

import { cn } from '@/lib/utils'
import type { Alert } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Cloud,
  Clock,
  AlertTriangle,
  Server,
  Truck,
  User,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react'

interface AlertsListProps {
  alerts: Alert[]
  onAlertClick?: (alertId: string) => void
  maxHeight?: string
  showAll?: boolean
}

const alertIcons = {
  weather: Cloud,
  delay: Clock,
  risk: AlertTriangle,
  system: Server,
  driver: Truck,
  customer: User,
}

const severityStyles = {
  info: {
    badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    indicator: 'bg-blue-500',
  },
  warning: {
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    indicator: 'bg-amber-500',
  },
  critical: {
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
    indicator: 'bg-red-500',
  },
}

export function AlertsList({
  alerts,
  onAlertClick,
  maxHeight = '400px',
  showAll = false,
}: AlertsListProps) {
  const displayAlerts = showAll ? alerts : alerts.slice(0, 5)

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
        <h3 className="font-semibold text-white">Alerts</h3>
        <Badge variant="outline" className="border-zinc-700 text-zinc-400">
          {alerts.filter(a => !a.isRead).length} unread
        </Badge>
      </div>
      <ScrollArea style={{ maxHeight }}>
        <div className="divide-y divide-zinc-800/50">
          {displayAlerts.map(alert => {
            const Icon = alertIcons[alert.type]
            const styles = severityStyles[alert.severity]

            return (
              <button
                key={alert.id}
                onClick={() => onAlertClick?.(alert.id)}
                className={cn(
                  'flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-zinc-800/30',
                  !alert.isRead && 'bg-zinc-800/20'
                )}
              >
                <div
                  className={cn(
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                    alert.severity === 'critical'
                      ? 'bg-red-500/20'
                      : alert.severity === 'warning'
                        ? 'bg-amber-500/20'
                        : 'bg-blue-500/20'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4',
                      alert.severity === 'critical'
                        ? 'text-red-400'
                        : alert.severity === 'warning'
                          ? 'text-amber-400'
                          : 'text-blue-400'
                    )}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white truncate">{alert.title}</p>
                    {!alert.isRead && (
                      <div className={cn('h-2 w-2 shrink-0 rounded-full', styles.indicator)} />
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-400 line-clamp-2">{alert.message}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-zinc-500">{alert.timestamp}</span>
                    {alert.actionRequired && (
                      <Badge variant="outline" className="text-xs border-amber-500/30 bg-amber-500/10 text-amber-400 py-0">
                        Action Required
                      </Badge>
                    )}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-600 mt-2" />
              </button>
            )
          })}
        </div>
      </ScrollArea>
      {!showAll && alerts.length > 5 && (
        <div className="border-t border-zinc-800 p-3">
          <Button
            variant="ghost"
            className="w-full text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            View All Alerts
          </Button>
        </div>
      )}
    </div>
  )
}
