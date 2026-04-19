'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { TopHeader } from '@/components/dashboard/top-header'
import { CSVUploadDrawer } from '@/components/dashboard/csv-upload-drawer'
import { CommandCenterView } from '@/components/views/command-center-view'
import { InterventionsView } from '@/components/views/interventions-view'
import { AnalyticsView } from '@/components/views/analytics-view'
import {
  RoutePlannerView,
  FleetTrackingView,
  DeliveriesView,
  AlertsView,
  DriversView,
  SettingsView,
} from '@/components/views/other-views'
import type { DashboardView } from '@/lib/types'
import {
  mockKPIData,
  mockDeliveryStops,
  mockFleetVehicles,
  mockAlerts,
  mockInterventions,
  mockInterventionCategories,
  mockDrivers,
  mockHubs,
} from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function Dashboard() {
  const [activeView, setActiveView] = useState<DashboardView>('command-center')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [selectedHub, setSelectedHub] = useState(mockHubs[0].id)
  const [uploadDrawerOpen, setUploadDrawerOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate initial data load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const unreadAlerts = mockAlerts.filter(a => !a.isRead).length

  const renderView = () => {
    if (isLoading) {
      return (
        <div className="flex h-full items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
            <p className="text-zinc-400">Loading dashboard...</p>
          </div>
        </div>
      )
    }

    switch (activeView) {
      case 'command-center':
        return (
          <CommandCenterView
            kpiData={mockKPIData}
            stops={mockDeliveryStops}
            vehicles={mockFleetVehicles}
            alerts={mockAlerts}
            interventions={mockInterventions}
          />
        )
      case 'interventions':
        return (
          <InterventionsView
            categories={mockInterventionCategories}
            recentInterventions={mockInterventions}
          />
        )
      case 'route-planner':
        return <RoutePlannerView stops={mockDeliveryStops} vehicles={mockFleetVehicles} />
      case 'fleet-tracking':
        return <FleetTrackingView vehicles={mockFleetVehicles} />
      case 'deliveries':
        return <DeliveriesView stops={mockDeliveryStops} />
      case 'alerts':
        return <AlertsView alerts={mockAlerts} />
      case 'analytics':
        return <AnalyticsView />
      case 'drivers':
        return <DriversView drivers={mockDrivers} />
      case 'settings':
        return <SettingsView />
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-zinc-950">
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        alertCount={unreadAlerts}
      />

      {/* Main Content */}
      <div
        className={cn(
          'flex flex-1 flex-col transition-all duration-300',
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        )}
      >
        {/* Top Header */}
        <TopHeader
          hubs={mockHubs}
          selectedHub={selectedHub}
          onHubChange={setSelectedHub}
          onUploadClick={() => setUploadDrawerOpen(true)}
          unreadAlerts={unreadAlerts}
        />

        {/* View Content */}
        <main className="flex-1 overflow-auto">{renderView()}</main>
      </div>

      {/* CSV Upload Drawer */}
      <CSVUploadDrawer open={uploadDrawerOpen} onOpenChange={setUploadDrawerOpen} />
    </div>
  )
}
