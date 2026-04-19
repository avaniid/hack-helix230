'use client'

import { useState } from 'react'
import { KPICard } from '@/components/dashboard/kpi-card'
import { RouteSwitcher } from '@/components/dashboard/route-switcher'
import { RouteMap } from '@/components/dashboard/route-map'
import { DeliveryQueue } from '@/components/dashboard/delivery-queue'
import { AlertsList } from '@/components/dashboard/alerts-list'
import { FleetCard } from '@/components/dashboard/fleet-card'
import { StopDetailsDrawer } from '@/components/dashboard/stop-details-drawer'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { DeliveryStop, FleetVehicle, Alert, Intervention, KPIData, RouteMode } from '@/lib/types'
import {
  Package,
  AlertTriangle,
  XCircle,
  DollarSign,
  Clock,
  Cloud,
  Phone,
  MessageSquare,
  Calendar,
} from 'lucide-react'

interface CommandCenterViewProps {
  kpiData: KPIData
  stops: DeliveryStop[]
  vehicles: FleetVehicle[]
  alerts: Alert[]
  interventions: Intervention[]
}

export function CommandCenterView({
  kpiData,
  stops,
  vehicles,
  alerts,
  interventions,
}: CommandCenterViewProps) {
  const [routeMode, setRouteMode] = useState<RouteMode>('delta')
  const [selectedStopId, setSelectedStopId] = useState<string | undefined>()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const selectedStop = stops.find(s => s.id === selectedStopId) || null

  const handleStopClick = (stopId: string) => {
    setSelectedStopId(stopId)
    setDrawerOpen(true)
  }

  const handleAction = (action: string, stopId: string) => {
    console.log('[v0] Action triggered:', action, 'for stop:', stopId)
  }

  return (
    <div className="flex flex-col gap-8 p-6 pb-8 overflow-y-auto">
      {/* Section 1: KPI Cards */}
      <section>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          <KPICard
            title="Total Stops"
            value={kpiData.totalStops}
            icon={<Package className="h-5 w-5" />}
            trend={{ value: 12, label: 'vs yesterday' }}
          />
          <KPICard
            title="High Risk Stops"
            value={kpiData.highRiskStops}
            icon={<AlertTriangle className="h-5 w-5" />}
            variant="warning"
            trend={{ value: -8, label: 'vs yesterday' }}
          />
          <KPICard
            title="Predicted Failures"
            value={kpiData.predictedFailedDeliveries}
            icon={<XCircle className="h-5 w-5" />}
            variant="danger"
            trend={{ value: -15, label: 'vs yesterday' }}
          />
          <KPICard
            title="Expected Savings"
            value={kpiData.expectedSavings}
            icon={<DollarSign className="h-5 w-5" />}
            variant="success"
            prefix="₹"
            trend={{ value: 23, label: 'vs yesterday' }}
          />
          <KPICard
            title="On-Time Score"
            value={kpiData.onTimeDeliveryScore}
            icon={<Clock className="h-5 w-5" />}
            variant="success"
            suffix="%"
            trend={{ value: 2.5, label: 'vs last week' }}
          />
          <KPICard
            title="Weather Risk"
            value={kpiData.weatherRiskPercent}
            icon={<Cloud className="h-5 w-5" />}
            variant={kpiData.weatherRiskPercent > 25 ? 'warning' : 'default'}
            suffix="%"
          />
        </div>
      </section>

      {/* Section 2: Route Map + Delivery Queue */}
      <section>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Left: Route Switcher + Map */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <RouteSwitcher activeMode={routeMode} onModeChange={setRouteMode} />
            <RouteMap
              stops={stops}
              vehicles={vehicles}
              mode={routeMode}
              selectedStopId={selectedStopId}
              onStopClick={handleStopClick}
              className="h-[420px]"
            />
          </div>

          {/* Right: Delivery Queue */}
          <div className="lg:col-span-1">
            <DeliveryQueue
              stops={stops}
              selectedStopId={selectedStopId}
              onStopSelect={handleStopClick}
            />
          </div>
        </div>
      </section>

      {/* Section 3: Alerts + Fleet (separate row, clear boundaries) */}
      <section>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Alerts Panel */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <h3 className="text-base font-semibold text-white">Alerts</h3>
              <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                {alerts.filter(a => !a.isRead).length} unread
              </Badge>
            </div>
            <ScrollArea className="h-[280px]">
              <div className="p-2">
                {alerts.slice(0, 5).map(alert => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-4 rounded-lg p-4 hover:bg-zinc-800/30 transition-colors"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${alert.severity === 'critical'
                          ? 'bg-red-500/20'
                          : alert.severity === 'warning'
                            ? 'bg-amber-500/20'
                            : 'bg-blue-500/20'
                        }`}
                    >
                      {alert.type === 'weather' ? (
                        <Cloud className={`h-5 w-5 ${alert.severity === 'critical' ? 'text-red-400' : alert.severity === 'warning' ? 'text-amber-400' : 'text-blue-400'}`} />
                      ) : alert.type === 'delay' ? (
                        <Clock className={`h-5 w-5 ${alert.severity === 'critical' ? 'text-red-400' : alert.severity === 'warning' ? 'text-amber-400' : 'text-blue-400'}`} />
                      ) : (
                        <AlertTriangle className={`h-5 w-5 ${alert.severity === 'critical' ? 'text-red-400' : alert.severity === 'warning' ? 'text-amber-400' : 'text-blue-400'}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white truncate">{alert.title}</span>
                        {!alert.isRead && (
                          <span className={`h-2 w-2 shrink-0 rounded-full ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                        )}
                      </div>
                      <p className="text-sm text-zinc-400 line-clamp-1 mb-2">{alert.message}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-500">{alert.timestamp}</span>
                        {alert.actionRequired && (
                          <Badge className="text-xs border-amber-500/30 bg-amber-500/10 text-amber-400 px-2 py-0.5">
                            Action Required
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Live Fleet Panel */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <h3 className="text-base font-semibold text-white">Live Fleet</h3>
              <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                {vehicles.length} active
              </Badge>
            </div>
            <ScrollArea className="h-[280px]">
              <div className="flex flex-col gap-4 p-4">
                {vehicles.slice(0, 3).map(vehicle => (
                  <FleetCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </section>

      {/* Section 4: Recent Interventions (completely separate section) */}
      <section>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
            <h3 className="text-base font-semibold text-white">Recent Interventions</h3>
            <Badge variant="outline" className="border-zinc-700 text-zinc-400">
              {interventions.length} today
            </Badge>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {interventions.slice(0, 4).map(intervention => (
                <div
                  key={intervention.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-800/30 p-5"
                >
                  {/* Icon + Status Row */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${intervention.status === 'completed'
                          ? 'bg-emerald-500/20'
                          : intervention.status === 'in-progress'
                            ? 'bg-blue-500/20'
                            : 'bg-zinc-700/50'
                        }`}
                    >
                      {intervention.type === 'sms' ? (
                        <MessageSquare className={`h-5 w-5 ${intervention.status === 'completed' ? 'text-emerald-400' : intervention.status === 'in-progress' ? 'text-blue-400' : 'text-zinc-400'}`} />
                      ) : intervention.type === 'call' ? (
                        <Phone className={`h-5 w-5 ${intervention.status === 'completed' ? 'text-emerald-400' : intervention.status === 'in-progress' ? 'text-blue-400' : 'text-zinc-400'}`} />
                      ) : (
                        <Calendar className={`h-5 w-5 ${intervention.status === 'completed' ? 'text-emerald-400' : intervention.status === 'in-progress' ? 'text-blue-400' : 'text-zinc-400'}`} />
                      )}
                    </div>
                    <Badge
                      className={`text-xs px-2.5 py-1 ${intervention.status === 'completed'
                          ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                          : intervention.status === 'in-progress'
                            ? 'border-blue-500/30 text-blue-400 bg-blue-500/10'
                            : 'border-zinc-600 text-zinc-400 bg-zinc-700/30'
                        }`}
                    >
                      {intervention.status === 'in-progress' ? 'In Progress' : intervention.status.charAt(0).toUpperCase() + intervention.status.slice(1)}
                    </Badge>
                  </div>

                  {/* Customer Name */}
                  <h4 className="text-sm font-semibold text-white mb-2 truncate">
                    {intervention.customerName}
                  </h4>

                  {/* Timestamp */}
                  <p className="text-xs text-zinc-500 mb-3">{intervention.timestamp}</p>

                  {/* Outcome */}
                  {intervention.outcome && (
                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                      {intervention.outcome}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stop Details Drawer */}
      <StopDetailsDrawer
        stop={selectedStop}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onAction={handleAction}
      />
    </div>
  )
}
