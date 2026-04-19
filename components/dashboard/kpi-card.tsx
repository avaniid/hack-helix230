'use client'

import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: {
    value: number
    label: string
  }
  variant?: 'default' | 'success' | 'warning' | 'danger'
  suffix?: string
  prefix?: string
}

export function KPICard({
  title,
  value,
  icon,
  trend,
  variant = 'default',
  suffix,
  prefix,
}: KPICardProps) {
  const variantStyles = {
    default: {
      icon: 'bg-zinc-800 text-zinc-300',
      border: 'border-zinc-800',
    },
    success: {
      icon: 'bg-emerald-500/10 text-emerald-400',
      border: 'border-emerald-500/20',
    },
    warning: {
      icon: 'bg-amber-500/10 text-amber-400',
      border: 'border-amber-500/20',
    },
    danger: {
      icon: 'bg-red-500/10 text-red-400',
      border: 'border-red-500/20',
    },
  }

  const TrendIcon =
    trend?.value === 0 ? Minus : trend && trend.value > 0 ? TrendingUp : TrendingDown

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border bg-zinc-900/50 p-5 transition-all hover:bg-zinc-900/80',
        variantStyles[variant].border
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-zinc-400">{title}</p>
          <p className="text-3xl font-bold text-white">
            {prefix}
            {typeof value === 'number' ? value.toLocaleString() : value}
            {suffix}
          </p>
          {trend && (
            <div className="flex items-center gap-1.5">
              <TrendIcon
                className={cn(
                  'h-4 w-4',
                  trend.value > 0
                    ? 'text-emerald-400'
                    : trend.value < 0
                      ? 'text-red-400'
                      : 'text-zinc-400'
                )}
              />
              <span
                className={cn(
                  'text-sm font-medium',
                  trend.value > 0
                    ? 'text-emerald-400'
                    : trend.value < 0
                      ? 'text-red-400'
                      : 'text-zinc-400'
                )}
              >
                {trend.value > 0 ? '+' : ''}
                {trend.value}%
              </span>
              <span className="text-sm text-zinc-500">{trend.label}</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-lg',
            variantStyles[variant].icon
          )}
        >
          {icon}
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div
        className={cn(
          'absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100',
          variant === 'success' && 'bg-gradient-to-br from-emerald-500/5 to-transparent',
          variant === 'warning' && 'bg-gradient-to-br from-amber-500/5 to-transparent',
          variant === 'danger' && 'bg-gradient-to-br from-red-500/5 to-transparent'
        )}
      />
    </div>
  )
}
