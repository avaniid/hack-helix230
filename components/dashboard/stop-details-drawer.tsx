'use client'

import { useState } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { DeliveryStop } from '@/lib/types'
import {
  MapPin,
  Phone,
  MessageSquare,
  Calendar,
  UserCog,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  History,
  Navigation,
  Target,
  Brain,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface StopDetailsDrawerProps {
  stop: DeliveryStop | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onAction: (action: string, stopId: string) => void
}

export function StopDetailsDrawer({ stop, open, onOpenChange, onAction }: StopDetailsDrawerProps) {
  const [notes, setNotes] = useState('')
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  if (!stop) return null

  const handleAction = async (action: string) => {
    setActionLoading(action)
    await new Promise(resolve => setTimeout(resolve, 800))
    onAction(action, stop.id)
    setActionLoading(null)
  }

  const riskReasons = [
    { reason: 'Customer availability history', impact: 35 },
    { reason: stop.addressIssue ? 'Address verification needed' : 'Delivery timing', impact: 28 },
    { reason: stop.weatherAffected ? 'Weather conditions' : 'Access restrictions', impact: 22 },
  ]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="right" 
        className="w-full border-zinc-800 bg-zinc-950 p-0 sm:max-w-lg"
      >
        <ScrollArea className="h-full">
          <div className="p-6">
            <SheetHeader className="mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <SheetTitle className="text-xl text-white">{stop.customerName}</SheetTitle>
                  <SheetDescription className="mt-1 flex items-center gap-2 text-zinc-400">
                    <MapPin className="h-4 w-4" />
                    {stop.address}
                  </SheetDescription>
                </div>
                <Badge
                  className={cn(
                    'text-sm',
                    stop.failureProbability >= 0.7
                      ? 'bg-red-500/20 text-red-400 border-red-500/30'
                      : stop.failureProbability >= 0.5
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                        : stop.failureProbability >= 0.3
                          ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  )}
                >
                  {Math.round(stop.failureProbability * 100)}% Risk
                </Badge>
              </div>
            </SheetHeader>

            {/* Mini Map Preview */}
            <div className="mb-6 h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-2 text-zinc-500">
                  <Navigation className="h-8 w-8" />
                  <span className="text-xs">Map Preview</span>
                </div>
              </div>
            </div>

            {/* AI Risk Analysis */}
            <div className="mb-6 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20">
                  <Brain className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white">AI Risk Analysis</h4>
                  <p className="text-xs text-zinc-400">
                    Confidence: {Math.round((1 - stop.failureProbability * 0.3) * 100)}%
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {riskReasons.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">{item.reason}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${item.impact}%` }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500">{item.impact}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Clock className="h-4 w-4" />
                  <span className="text-xs">Time Window</span>
                </div>
                <p className="mt-1 text-sm font-medium text-white">{stop.timeWindow}</p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Target className="h-4 w-4" />
                  <span className="text-xs">ETA</span>
                </div>
                <p className="mt-1 text-sm font-medium text-white">{stop.eta}</p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
                <div className="flex items-center gap-2 text-zinc-400">
                  <History className="h-4 w-4" />
                  <span className="text-xs">Success Rate</span>
                </div>
                <p className="mt-1 text-sm font-medium text-white">
                  {Math.round(stop.deliveryHistory.successRate * 100)}%
                </p>
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
                <div className="flex items-center gap-2 text-zinc-400">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs">Avg Time</span>
                </div>
                <p className="mt-1 text-sm font-medium text-white">
                  {stop.deliveryHistory.avgDeliveryTime}
                </p>
              </div>
            </div>

            {/* Route Position */}
            <div className="mb-6 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <h4 className="mb-3 text-sm font-medium text-white">Route Position</h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-zinc-500">Original</span>
                    <span className="text-lg font-bold text-zinc-400">#{stop.originalSequence}</span>
                  </div>
                  <Sparkles className="h-5 w-5 text-emerald-400" />
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-zinc-500">Optimized</span>
                    <span className="text-lg font-bold text-emerald-400">#{stop.optimizedSequence}</span>
                  </div>
                </div>
                {stop.isReordered && (
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                    {stop.originalSequence > stop.optimizedSequence ? 'Moved Earlier' : 'Moved Later'}
                  </Badge>
                )}
              </div>
            </div>

            {/* Contact Strategy */}
            <div className="mb-6 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
              <h4 className="mb-2 text-sm font-medium text-white">Recommended Contact Strategy</h4>
              <p className="text-sm text-zinc-400">{stop.contactStrategy}</p>
            </div>

            {/* Dispatcher Notes */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-white">
                Dispatcher Notes
              </label>
              <Textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Add notes for this stop..."
                className="border-zinc-800 bg-zinc-900/50 text-zinc-200 placeholder:text-zinc-600"
                rows={3}
              />
              <p className="mt-1 text-xs text-zinc-500">{stop.notes}</p>
            </div>

            <Separator className="my-6 bg-zinc-800" />

            {/* Actions */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-white">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="gap-2 border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  onClick={() => handleAction('sms')}
                  disabled={actionLoading !== null}
                >
                  <MessageSquare className="h-4 w-4" />
                  {actionLoading === 'sms' ? 'Sending...' : 'Send SMS'}
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  onClick={() => handleAction('call')}
                  disabled={actionLoading !== null}
                >
                  <Phone className="h-4 w-4" />
                  {actionLoading === 'call' ? 'Calling...' : 'Call Customer'}
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  onClick={() => handleAction('landmark')}
                  disabled={actionLoading !== null}
                >
                  <MapPin className="h-4 w-4" />
                  {actionLoading === 'landmark' ? 'Requesting...' : 'Request Pin'}
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  onClick={() => handleAction('reschedule')}
                  disabled={actionLoading !== null}
                >
                  <Calendar className="h-4 w-4" />
                  {actionLoading === 'reschedule' ? 'Processing...' : 'Reschedule'}
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="gap-2 border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                  onClick={() => handleAction('reassign')}
                  disabled={actionLoading !== null}
                >
                  <UserCog className="h-4 w-4" />
                  {actionLoading === 'reassign' ? 'Reassigning...' : 'Reassign Stop'}
                </Button>
                <Button
                  className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                  onClick={() => handleAction('reviewed')}
                  disabled={actionLoading !== null}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {actionLoading === 'reviewed' ? 'Marking...' : 'Mark Reviewed'}
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
