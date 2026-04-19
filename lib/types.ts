// Core delivery record from CSV
export interface DeliveryRecord {
  delivery_partner: string
  package_type: string
  vehicle_type: string
  delivery_mode: string
  region: string
  weather_condition: string
  distance_km: number
  package_weight_kg: number
  expected_time_hours: number
  delivery_rating: number
  delivery_cost: number
  delay_cost_per_hour: number
}

// Dashboard views
export type DashboardView =
  | 'command-center'
  | 'interventions'
  | 'route-planner'
  | 'fleet-tracking'
  | 'deliveries'
  | 'alerts'
  | 'analytics'
  | 'drivers'
  | 'settings'

// Route visualization mode
export type RouteMode = 'normal' | 'optimized' | 'delta'

// Stop risk level
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

// Delivery stop in queue
export interface DeliveryStop {
  id: string
  stopNumber: number
  customerName: string
  address: string
  shortAddress: string
  eta: string
  etaMinutes: number
  failureProbability: number
  riskLevel: RiskLevel
  riskReason: string
  originalSequence: number
  optimizedSequence: number
  suggestedAction: string
  needsContact: boolean
  weatherAffected: boolean
  addressIssue: boolean
  isReordered: boolean
  latitude: number
  longitude: number
  deliveryHistory: {
    totalDeliveries: number
    successRate: number
    avgDeliveryTime: string
  }
  contactStrategy: string
  timeWindow: string
  notes: string
}

// Fleet vehicle
export interface FleetVehicle {
  id: string
  vehicleId: string
  driverName: string
  driverAvatar: string
  stopsCompleted: number
  stopsRemaining: number
  currentLocation: string
  status: 'on-route' | 'delayed' | 'off-route' | 'idle' | 'returning'
  averageDelay: number
  nextStop: string
  nextStopRisk: number
  routeAdherence: number
  plannedEta: string
  actualEta: string
  latitude: number
  longitude: number
}

// Alert
export interface Alert {
  id: string
  type: 'weather' | 'delay' | 'risk' | 'system' | 'driver' | 'customer'
  severity: 'info' | 'warning' | 'critical'
  title: string
  message: string
  timestamp: string
  isRead: boolean
  actionRequired: boolean
  relatedStopId?: string
  relatedVehicleId?: string
}

// Intervention action
export interface Intervention {
  id: string
  type: 'sms' | 'call' | 'reschedule' | 'reassign' | 'verify' | 'landmark'
  stopId: string
  customerName: string
  status: 'pending' | 'in-progress' | 'completed' | 'failed'
  timestamp: string
  outcome?: string
  riskReduction?: number
}

// Intervention category
export interface InterventionCategory {
  id: string
  title: string
  description: string
  affectedStops: number
  recommendedReason: string
  expectedRiskReduction: number
  icon: string
}

// KPI data
export interface KPIData {
  totalStops: number
  highRiskStops: number
  predictedFailedDeliveries: number
  expectedSavings: number
  onTimeDeliveryScore: number
  weatherRiskPercent: number
}

// Route data
export interface RouteData {
  id: string
  vehicleId: string
  stops: DeliveryStop[]
  totalDistance: number
  totalTime: number
  optimizedDistance?: number
  optimizedTime?: number
  riskReduced?: number
  failedStopsAvoided?: number
  minutesSaved?: number
  distanceChange?: number
}

// CSV validation result
export interface CSVValidationResult {
  isValid: boolean
  totalRows: number
  validRows: number
  missingColumns: string[]
  extraColumns: string[]
  numericErrors: { row: number; column: string; value: string }[]
  previewData: Partial<DeliveryRecord>[]
}

// Prediction result
export interface PredictionResult {
  totalRows: number
  highRiskDeliveries: number
  averageFailureProbability: number
  riskDistribution: { level: RiskLevel; count: number }[]
}

// Optimization result
export interface OptimizationResult {
  optimizedRoutes: number
  interventionsGenerated: number
  estimatedDelayReduction: number
  costSavings: number
}

// Driver
export interface Driver {
  id: string
  name: string
  avatar: string
  phone: string
  email: string
  vehicleId: string
  status: 'active' | 'break' | 'offline'
  rating: number
  completedToday: number
  totalDeliveries: number
  onTimeRate: number
  zones: string[]
}

// Analytics data point
export interface AnalyticsDataPoint {
  label: string
  value: number
  change?: number
}

// Hub
export interface Hub {
  id: string
  name: string
  location: string
  vehicleCount: number
  activeRoutes: number
}
