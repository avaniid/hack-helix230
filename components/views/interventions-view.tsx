'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { InterventionCategory, Intervention } from '@/lib/types'
import {
  MessageSquare,
  MapPin,
  Calendar,
  Cloud,
  UserCog,
  Package,
  Play,
  CheckCircle2,
  Clock,
  Phone,
  TrendingDown,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface InterventionsViewProps {
  categories: InterventionCategory[]
  recentInterventions: Intervention[]
}

const iconMap: Record<string, React.ElementType> = {
  MessageSquare,
  MapPin,
  Calendar,
  Cloud,
  UserCog,
  Package,
}

export function InterventionsView({ categories, recentInterventions }: InterventionsViewProps) {
  const [activeTab, setActiveTab] = useState('recommended')
  const [triggeredCategories, setTriggeredCategories] = useState<string[]>([])

  const handleTriggerAction = (categoryId: string) => {
    if (!triggeredCategories.includes(categoryId)) {
      setTriggeredCategories([...triggeredCategories, categoryId])
    }
  }

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Intervention Center</h1>
          <p className="text-zinc-400">AI-powered actions to reduce delivery failures</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-2">
            <Zap className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-white">110 Stops</p>
              <p className="text-xs text-zinc-500">Need intervention</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2">
            <TrendingDown className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-emerald-400">-32%</p>
              <p className="text-xs text-emerald-400/70">Expected risk reduction</p>
            </div>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="recommended" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Recommended Actions
          </TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Action History
          </TabsTrigger>
          <TabsTrigger value="bulk" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Bulk Actions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="mt-6 flex-1">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {categories.map(category => {
              const Icon = iconMap[category.icon] || Zap
              const isTriggered = triggeredCategories.includes(category.id)

              return (
                <div
                  key={category.id}
                  className={cn(
                    'rounded-xl border p-5 transition-all',
                    isTriggered
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900/80'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
                      <Icon className="h-6 w-6 text-emerald-400" />
                    </div>
                    <Badge
                      variant="outline"
                      className="border-amber-500/30 bg-amber-500/10 text-amber-400"
                    >
                      {category.affectedStops} stops
                    </Badge>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-white">{category.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{category.description}</p>

                  <div className="mt-4 rounded-lg bg-zinc-800/50 p-3">
                    <p className="text-xs text-zinc-500">Why recommended</p>
                    <p className="mt-1 text-sm text-zinc-300">{category.recommendedReason}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-4 w-4 text-emerald-400" />
                      <span className="text-sm text-emerald-400">
                        -{category.expectedRiskReduction}% risk
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleTriggerAction(category.id)}
                      disabled={isTriggered}
                      className={cn(
                        'gap-2',
                        isTriggered
                          ? 'bg-emerald-600/50 text-emerald-200'
                          : 'bg-emerald-600 hover:bg-emerald-700'
                      )}
                    >
                      {isTriggered ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Triggered
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" />
                          Execute
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between border-b border-zinc-800 p-4">
              <h3 className="font-semibold text-white">Recent Action Log</h3>
              <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                {recentInterventions.length} actions today
              </Badge>
            </div>
            <ScrollArea className="h-[500px]">
              <div className="divide-y divide-zinc-800/50">
                {recentInterventions.map(intervention => (
                  <div key={intervention.id} className="flex items-center gap-4 p-4">
                    <div
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                        intervention.status === 'completed'
                          ? 'bg-emerald-500/20'
                          : intervention.status === 'in-progress'
                            ? 'bg-blue-500/20'
                            : intervention.status === 'failed'
                              ? 'bg-red-500/20'
                              : 'bg-zinc-700'
                      )}
                    >
                      {intervention.type === 'sms' ? (
                        <MessageSquare
                          className={cn(
                            'h-5 w-5',
                            intervention.status === 'completed'
                              ? 'text-emerald-400'
                              : intervention.status === 'in-progress'
                                ? 'text-blue-400'
                                : intervention.status === 'failed'
                                  ? 'text-red-400'
                                  : 'text-zinc-400'
                          )}
                        />
                      ) : intervention.type === 'call' ? (
                        <Phone
                          className={cn(
                            'h-5 w-5',
                            intervention.status === 'completed'
                              ? 'text-emerald-400'
                              : intervention.status === 'in-progress'
                                ? 'text-blue-400'
                                : intervention.status === 'failed'
                                  ? 'text-red-400'
                                  : 'text-zinc-400'
                          )}
                        />
                      ) : (
                        <Calendar
                          className={cn(
                            'h-5 w-5',
                            intervention.status === 'completed'
                              ? 'text-emerald-400'
                              : intervention.status === 'in-progress'
                                ? 'text-blue-400'
                                : intervention.status === 'failed'
                                  ? 'text-red-400'
                                  : 'text-zinc-400'
                          )}
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{intervention.customerName}</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-xs',
                            intervention.status === 'completed'
                              ? 'border-emerald-500/30 text-emerald-400'
                              : intervention.status === 'in-progress'
                                ? 'border-blue-500/30 text-blue-400'
                                : intervention.status === 'failed'
                                  ? 'border-red-500/30 text-red-400'
                                  : 'border-zinc-600 text-zinc-400'
                          )}
                        >
                          {intervention.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-zinc-400">
                        {intervention.type.charAt(0).toUpperCase() + intervention.type.slice(1)} intervention
                      </p>
                      {intervention.outcome && (
                        <p className="mt-1 text-sm text-zinc-500">{intervention.outcome}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-zinc-400">{intervention.timestamp}</p>
                      {intervention.riskReduction && (
                        <p className="text-sm text-emerald-400">-{intervention.riskReduction}% risk</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </TabsContent>

        <TabsContent value="bulk" className="mt-6">
          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800">
              <Zap className="h-8 w-8 text-zinc-500" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">Bulk Actions</h3>
            <p className="mt-2 max-w-md text-center text-zinc-400">
              Execute interventions for multiple stops at once. Select stops from the delivery queue
              or use filters to target specific categories.
            </p>
            <Button className="mt-6 gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Play className="h-4 w-4" />
              Configure Bulk Action
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
