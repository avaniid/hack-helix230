'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts'
import { mockAnalyticsData } from '@/lib/mock-data'
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react'

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899']

export function AnalyticsView() {
  return (
    <div className="flex h-full flex-col gap-6 overflow-auto p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-zinc-400">Delivery performance insights and trends</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <TrendingUp className="mr-1 h-3 w-3" />
            +12.5% improvement this week
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="overview" className="flex-1">
        <TabsList className="bg-zinc-900 border border-zinc-800">
          <TabsTrigger value="overview" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Overview
          </TabsTrigger>
          <TabsTrigger value="failures" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Failure Analysis
          </TabsTrigger>
          <TabsTrigger value="optimization" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Optimization Impact
          </TabsTrigger>
          <TabsTrigger value="drivers" className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400">
            Driver Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Failure Probability Distribution */}
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-white">Risk Distribution</CardTitle>
                <CardDescription className="text-zinc-400">
                  Delivery stops by failure probability
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnalyticsData.failureProbabilityDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="range" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Failures by Hour */}
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-white">Failures by Hour</CardTitle>
                <CardDescription className="text-zinc-400">
                  Peak failure times throughout the day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockAnalyticsData.failuresByHour}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="hour" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="failures"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Failure Reasons */}
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-white">Failure Reasons</CardTitle>
                <CardDescription className="text-zinc-400">
                  Breakdown of delivery failure causes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-8">
                  <ResponsiveContainer width="50%" height={250}>
                    <PieChart>
                      <Pie
                        data={mockAnalyticsData.failureReasons}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="count"
                      >
                        {mockAnalyticsData.failureReasons.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#18181b',
                          border: '1px solid #27272a',
                          borderRadius: '8px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-2">
                    {mockAnalyticsData.failureReasons.map((item, index) => (
                      <div key={item.reason} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span className="text-sm text-zinc-300">{item.reason}</span>
                        </div>
                        <span className="text-sm font-medium text-white">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* First Attempt Success Rate */}
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-white">First-Attempt Success Rate</CardTitle>
                <CardDescription className="text-zinc-400">
                  Monthly trend of successful first deliveries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={mockAnalyticsData.firstAttemptSuccess}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} domain={[80, 95]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rate"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: '#10b981', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="failures" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Failures by Zone */}
            <Card className="border-zinc-800 bg-zinc-900/50 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Failures by Zone</CardTitle>
                <CardDescription className="text-zinc-400">
                  Delivery failure rates across different zones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnalyticsData.failuresByZone} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis type="number" stroke="#71717a" fontSize={12} />
                    <YAxis dataKey="zone" type="category" stroke="#71717a" fontSize={12} width={120} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="failures" fill="#ef4444" radius={[0, 4, 4, 0]} name="Failures" />
                    <Bar dataKey="total" fill="#27272a" radius={[0, 4, 4, 0]} name="Total" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Optimization Impact */}
            <Card className="border-zinc-800 bg-zinc-900/50 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Route Optimization Impact</CardTitle>
                <CardDescription className="text-zinc-400">
                  Failure rate comparison before and after AI optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnalyticsData.optimizationImpact}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="week" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="before" fill="#ef4444" radius={[4, 4, 0, 0]} name="Before" />
                    <Bar dataKey="after" fill="#10b981" radius={[4, 4, 0, 0]} name="After" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Intervention Effectiveness */}
            <Card className="border-zinc-800 bg-zinc-900/50 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Intervention Effectiveness</CardTitle>
                <CardDescription className="text-zinc-400">
                  Success rate of different intervention types
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockAnalyticsData.interventionEffectiveness}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                    <XAxis dataKey="type" stroke="#71717a" fontSize={12} />
                    <YAxis stroke="#71717a" fontSize={12} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#18181b',
                        border: '1px solid #27272a',
                        borderRadius: '8px',
                      }}
                      labelStyle={{ color: '#fff' }}
                      formatter={(value: number) => [`${value}%`, 'Success Rate']}
                    />
                    <Bar dataKey="success" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="drivers" className="mt-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Driver-Zone Performance</CardTitle>
              <CardDescription className="text-zinc-400">
                Success rates by driver and zone combination
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalyticsData.driverZonePerformance.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/30 p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-400">
                        {item.driver.split(' ')[0][0]}{item.driver.split(' ')[1]?.[0] || ''}
                      </div>
                      <div>
                        <p className="font-medium text-white">{item.driver}</p>
                        <p className="text-sm text-zinc-400">{item.zone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-700">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${item.successRate}%` }}
                        />
                      </div>
                      <span className="w-12 text-right font-semibold text-emerald-400">
                        {item.successRate}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
