'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FleetCard } from '@/components/dashboard/fleet-card'
import { AlertsList } from '@/components/dashboard/alerts-list'
import { DeliveryQueue } from '@/components/dashboard/delivery-queue'
import { RouteMap } from '@/components/dashboard/route-map'
import { RouteSwitcher } from '@/components/dashboard/route-switcher'
import { StopDetailsDrawer } from '@/components/dashboard/stop-details-drawer'
import type { FleetVehicle, Alert, DeliveryStop, Driver, RouteMode } from '@/lib/types'
import {
  Route,
  Truck,
  Package,
  Bell,
  Users,
  Settings,
  Search,
  Filter,
  MapPin,
  Clock,
  Star,
  Phone,
  Mail,
  CheckCircle2,
  AlertTriangle,
  Coffee,
  Save,
  RefreshCw,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Route Planner View
export function RoutePlannerView({ stops, vehicles }: { stops: DeliveryStop[]; vehicles: FleetVehicle[] }) {
  const [routeMode, setRouteMode] = useState<RouteMode>('optimized')
  const [selectedStopId, setSelectedStopId] = useState<string | undefined>()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const selectedStop = stops.find(s => s.id === selectedStopId) || null

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Route Planner</h1>
          <p className="text-zinc-400">Plan and optimize delivery routes</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
            <RefreshCw className="h-4 w-4" />
            Re-optimize
          </Button>
          <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Save className="h-4 w-4" />
            Save Routes
          </Button>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <RouteSwitcher activeMode={routeMode} onModeChange={setRouteMode} />
          <RouteMap
            stops={stops}
            vehicles={vehicles}
            mode={routeMode}
            selectedStopId={selectedStopId}
            onStopClick={(id) => {
              setSelectedStopId(id)
              setDrawerOpen(true)
            }}
            className="min-h-[500px] flex-1"
          />
        </div>
        <DeliveryQueue
          stops={stops}
          selectedStopId={selectedStopId}
          onStopSelect={(id) => {
            setSelectedStopId(id)
            setDrawerOpen(true)
          }}
        />
      </div>

      <StopDetailsDrawer
        stop={selectedStop}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onAction={() => {}}
      />
    </div>
  )
}

// Fleet Tracking View
export function FleetTrackingView({ vehicles }: { vehicles: FleetVehicle[] }) {
  const [selectedVehicle, setSelectedVehicle] = useState<string | undefined>()
  const [filter, setFilter] = useState<'all' | 'on-route' | 'delayed' | 'off-route'>('all')

  const filteredVehicles = vehicles.filter(v => {
    if (filter === 'all') return true
    return v.status === filter
  })

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Fleet Tracking</h1>
          <p className="text-zinc-400">Monitor all vehicles in real-time</p>
        </div>
        <div className="flex items-center gap-2">
          {(['all', 'on-route', 'delayed', 'off-route'] as const).map(f => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }
            >
              {f === 'all' ? 'All' : f.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid flex-1 gap-6 lg:grid-cols-3">
        {/* Map */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 lg:col-span-2">
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <Truck className="mx-auto h-12 w-12 text-zinc-500" />
              <p className="mt-4 text-lg font-medium text-white">Live Fleet Map</p>
              <p className="text-sm text-zinc-400">
                {vehicles.filter(v => v.status === 'on-route').length} vehicles active
              </p>
            </div>
          </div>
        </div>

        {/* Vehicle List */}
        <ScrollArea className="h-[600px]">
          <div className="space-y-4">
            {filteredVehicles.map(vehicle => (
              <FleetCard
                key={vehicle.id}
                vehicle={vehicle}
                isSelected={selectedVehicle === vehicle.id}
                onClick={() => setSelectedVehicle(vehicle.id)}
              />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

// Deliveries View
export function DeliveriesView({ stops }: { stops: DeliveryStop[] }) {
  const [selectedStopId, setSelectedStopId] = useState<string | undefined>()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const selectedStop = stops.find(s => s.id === selectedStopId) || null
  const filteredStops = stops.filter(s =>
    s.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Deliveries</h1>
          <p className="text-zinc-400">Manage all delivery stops</p>
        </div>
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            placeholder="Search deliveries..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="border-zinc-800 bg-zinc-900 pl-10 text-zinc-200 placeholder:text-zinc-500"
          />
        </div>
      </div>

      <div className="flex-1">
        <DeliveryQueue
          stops={filteredStops}
          selectedStopId={selectedStopId}
          onStopSelect={(id) => {
            setSelectedStopId(id)
            setDrawerOpen(true)
          }}
        />
      </div>

      <StopDetailsDrawer
        stop={selectedStop}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onAction={() => {}}
      />
    </div>
  )
}

// Alerts View
export function AlertsView({ alerts }: { alerts: Alert[] }) {
  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Alerts</h1>
          <p className="text-zinc-400">System notifications and warnings</p>
        </div>
        <Button variant="outline" className="gap-2 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
          <CheckCircle2 className="h-4 w-4" />
          Mark All Read
        </Button>
      </div>

      <AlertsList alerts={alerts} showAll maxHeight="calc(100vh - 200px)" />
    </div>
  )
}

// Drivers View
export function DriversView({ drivers }: { drivers: Driver[] }) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredDrivers = drivers.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Drivers</h1>
          <p className="text-zinc-400">Manage your delivery team</p>
        </div>
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            placeholder="Search drivers..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="border-zinc-800 bg-zinc-900 pl-10 text-zinc-200 placeholder:text-zinc-500"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredDrivers.map(driver => (
          <Card key={driver.id} className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-lg font-bold text-white">
                    {driver.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{driver.name}</h3>
                    <p className="text-sm text-zinc-400">{driver.vehicleId}</p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    driver.status === 'active'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                      : driver.status === 'break'
                        ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                        : 'border-zinc-600 text-zinc-400'
                  )}
                >
                  {driver.status === 'active' ? 'Active' : driver.status === 'break' ? 'On Break' : 'Offline'}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-white">{driver.completedToday}</p>
                  <p className="text-xs text-zinc-500">Today</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-emerald-400">{driver.onTimeRate}%</p>
                  <p className="text-xs text-zinc-500">On-time</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-lg font-bold text-white">{driver.rating}</span>
                  </div>
                  <p className="text-xs text-zinc-500">Rating</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1">
                {driver.zones.map(zone => (
                  <Badge key={zone} variant="outline" className="border-zinc-700 text-xs text-zinc-400">
                    {zone}
                  </Badge>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-1 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
                  <Phone className="h-3 w-3" />
                  Call
                </Button>
                <Button variant="outline" size="sm" className="flex-1 gap-1 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
                  <Mail className="h-3 w-3" />
                  Message
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Settings View
export function SettingsView() {
  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-zinc-400">Configure your RouteMind preferences</p>
      </div>

      <Tabs defaultValue="general" className="flex-1">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="general" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            General
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Notifications
          </TabsTrigger>
          <TabsTrigger value="integrations" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Integrations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">General Settings</CardTitle>
              <CardDescription className="text-zinc-400">
                Configure general application settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Auto-optimize routes</p>
                  <p className="text-sm text-zinc-400">Automatically optimize routes when new data is uploaded</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Real-time tracking</p>
                  <p className="text-sm text-zinc-400">Enable live vehicle position updates</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Predictive alerts</p>
                  <p className="text-sm text-zinc-400">Get notified about potential delivery issues</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Notification Preferences</CardTitle>
              <CardDescription className="text-zinc-400">
                Choose what notifications you receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">High-risk alerts</p>
                  <p className="text-sm text-zinc-400">Notifications for stops with high failure risk</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Weather alerts</p>
                  <p className="text-sm text-zinc-400">Get notified about weather-related risks</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Vehicle alerts</p>
                  <p className="text-sm text-zinc-400">Notifications for off-route or delayed vehicles</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Integrations</CardTitle>
              <CardDescription className="text-zinc-400">
                Connect with external services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20">
                    <MapPin className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">GPS Provider</p>
                    <p className="text-sm text-zinc-400">Connected</p>
                  </div>
                </div>
                <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">Active</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                    <Package className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">Order Management</p>
                    <p className="text-sm text-zinc-400">Not connected</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-700">
                  Connect
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
