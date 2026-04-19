'use client'

import {
  LayoutDashboard,
  Zap,
  Route,
  Truck,
  Package,
  Bell,
  BarChart3,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DashboardView } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface SidebarProps {
  activeView: DashboardView
  onViewChange: (view: DashboardView) => void
  isCollapsed: boolean
  onToggleCollapse: () => void
  alertCount?: number
}

const navItems: { id: DashboardView; label: string; icon: React.ElementType }[] = [
  { id: 'command-center', label: 'Command Center', icon: LayoutDashboard },
  { id: 'interventions', label: 'Interventions', icon: Zap },
  { id: 'route-planner', label: 'Route Planner', icon: Route },
  { id: 'fleet-tracking', label: 'Fleet Tracking', icon: Truck },
  { id: 'deliveries', label: 'Deliveries', icon: Package },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'drivers', label: 'Drivers', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({
  activeView,
  onViewChange,
  isCollapsed,
  onToggleCollapse,
  alertCount = 0,
}: SidebarProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-zinc-800 bg-zinc-950 transition-all duration-300',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-zinc-800 px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <Route className="h-5 w-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">RouteMind</span>
                <span className="text-xs text-zinc-500">Logistics AI</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
          {navItems.map(item => {
            const isActive = activeView === item.id
            const Icon = item.icon
            const showBadge = item.id === 'alerts' && alertCount > 0

            const button = (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                )}
              >
                <Icon
                  className={cn(
                    'h-5 w-5 shrink-0 transition-colors',
                    isActive ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-300'
                  )}
                />
                {!isCollapsed && <span>{item.label}</span>}
                {showBadge && (
                  <span
                    className={cn(
                      'flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white',
                      isCollapsed ? 'absolute right-1 top-1' : 'ml-auto'
                    )}
                  >
                    {alertCount > 99 ? '99+' : alertCount}
                  </span>
                )}
                {isActive && (
                  <div className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-emerald-400" />
                )}
              </button>
            )

            if (isCollapsed) {
              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>{button}</TooltipTrigger>
                  <TooltipContent side="right" className="bg-zinc-800 text-zinc-200">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return button
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="border-t border-zinc-800 p-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            className="w-full justify-center text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            {!isCollapsed && <span className="ml-2">Collapse</span>}
          </Button>
        </div>
      </aside>
    </TooltipProvider>
  )
}
