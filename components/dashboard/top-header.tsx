'use client'

import { useState } from 'react'
import {
  Search,
  Calendar,
  Cloud,
  CloudRain,
  Sun,
  Upload,
  Bell,
  ChevronDown,
  LogOut,
  User,
  Settings,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import type { Hub } from '@/lib/types'

interface TopHeaderProps {
  hubs: Hub[]
  selectedHub: string
  onHubChange: (hubId: string) => void
  onUploadClick: () => void
  unreadAlerts: number
}

export function TopHeader({
  hubs,
  selectedHub,
  onHubChange,
  onUploadClick,
  unreadAlerts,
}: TopHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  // Mock weather data
  const weather = {
    condition: 'Partly Cloudy',
    temp: 68,
    risk: 'low',
  }

  const WeatherIcon = weather.condition.includes('Rain') ? CloudRain : weather.condition.includes('Cloud') ? Cloud : Sun

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/95 px-6 backdrop-blur-sm">
      {/* Left section: Search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            type="search"
            placeholder="Search stops, drivers, vehicles..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-80 border-zinc-800 bg-zinc-900 pl-10 text-zinc-200 placeholder:text-zinc-500 focus:border-emerald-500/50 focus:ring-emerald-500/20"
          />
        </div>
      </div>

      {/* Center section: Date, Hub, Weather */}
      <div className="flex items-center gap-4">
        {/* Date */}
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-1.5">
          <Calendar className="h-4 w-4 text-zinc-400" />
          <span className="text-sm text-zinc-300">{today}</span>
        </div>

        {/* Hub Selector */}
        <Select value={selectedHub} onValueChange={onHubChange}>
          <SelectTrigger className="w-48 border-zinc-800 bg-zinc-900/50 text-zinc-300">
            <SelectValue placeholder="Select Hub" />
          </SelectTrigger>
          <SelectContent className="border-zinc-800 bg-zinc-900">
            {hubs.map(hub => (
              <SelectItem key={hub.id} value={hub.id} className="text-zinc-300 focus:bg-zinc-800 focus:text-white">
                {hub.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Weather */}
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-1.5">
          <WeatherIcon className="h-4 w-4 text-amber-400" />
          <span className="text-sm text-zinc-300">{weather.temp}°F</span>
          <Badge
            variant="outline"
            className={
              weather.risk === 'high'
                ? 'border-red-500/30 bg-red-500/10 text-red-400'
                : weather.risk === 'medium'
                  ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                  : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
            }
          >
            {weather.risk === 'low' ? 'Low Risk' : weather.risk === 'medium' ? 'Moderate' : 'High Risk'}
          </Badge>
        </div>
      </div>

      {/* Right section: Upload, Notifications, User */}
      <div className="flex items-center gap-3">
        {/* Upload Dataset Button */}
        <Button
          onClick={onUploadClick}
          className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <Upload className="h-4 w-4" />
          Upload Dataset
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:bg-zinc-800 hover:text-white">
          <Bell className="h-5 w-5" />
          {unreadAlerts > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
              {unreadAlerts > 9 ? '9+' : unreadAlerts}
            </span>
          )}
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 px-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white">
                JD
              </div>
              <div className="hidden flex-col items-start text-left lg:flex">
                <span className="text-sm font-medium text-zinc-200">John Doe</span>
                <span className="text-xs text-zinc-500">Dispatch Manager</span>
              </div>
              <ChevronDown className="h-4 w-4 text-zinc-500" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 border-zinc-800 bg-zinc-900">
            <DropdownMenuItem className="gap-2 text-zinc-300 focus:bg-zinc-800 focus:text-white">
              <User className="h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 text-zinc-300 focus:bg-zinc-800 focus:text-white">
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuItem className="gap-2 text-red-400 focus:bg-zinc-800 focus:text-red-300">
              <LogOut className="h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
