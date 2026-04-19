import type {
  DeliveryRecord,
  CSVValidationResult,
  PredictionResult,
  OptimizationResult,
  KPIData,
  DeliveryStop,
  FleetVehicle,
  Alert,
  Intervention,
  RouteData,
  Driver,
} from '@/lib/types'
import {
  mockKPIData,
  mockDeliveryStops,
  mockFleetVehicles,
  mockAlerts,
  mockInterventions,
  mockDrivers,
} from '@/lib/mock-data'

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Required columns for CSV validation
const REQUIRED_COLUMNS = [
  'delivery_partner',
  'package_type',
  'vehicle_type',
  'delivery_mode',
  'region',
  'weather_condition',
  'distance_km',
  'package_weight_kg',
  'expected_time_hours',
  'delivery_rating',
  'delivery_cost',
  'delay_cost_per_hour',
]

const NUMERIC_COLUMNS = [
  'distance_km',
  'package_weight_kg',
  'expected_time_hours',
  'delivery_rating',
  'delivery_cost',
  'delay_cost_per_hour',
]

export async function uploadDataset(file: File): Promise<{ success: boolean; data: string[][] }> {
  await delay(800)
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const rows = text.split('\n').map(row => row.split(',').map(cell => cell.trim()))
      resolve({ success: true, data: rows })
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsText(file)
  })
}

export async function validateDataset(data: string[][]): Promise<CSVValidationResult> {
  await delay(500)
  
  if (data.length === 0) {
    return {
      isValid: false,
      totalRows: 0,
      validRows: 0,
      missingColumns: REQUIRED_COLUMNS,
      extraColumns: [],
      numericErrors: [],
      previewData: [],
    }
  }

  const headers = data[0].map(h => h.toLowerCase().replace(/['"]/g, ''))
  const missingColumns = REQUIRED_COLUMNS.filter(col => !headers.includes(col))
  const extraColumns = headers.filter(h => !REQUIRED_COLUMNS.includes(h) && h !== '')
  
  const numericErrors: CSVValidationResult['numericErrors'] = []
  
  // Validate numeric columns
  for (let i = 1; i < Math.min(data.length, 100); i++) {
    const row = data[i]
    NUMERIC_COLUMNS.forEach(col => {
      const colIndex = headers.indexOf(col)
      if (colIndex !== -1 && row[colIndex] !== undefined) {
        const value = row[colIndex].replace(/['"]/g, '')
        if (value && isNaN(parseFloat(value))) {
          numericErrors.push({ row: i, column: col, value })
        }
      }
    })
  }
  
  // Create preview data
  const previewData: Partial<DeliveryRecord>[] = []
  for (let i = 1; i < Math.min(data.length, 11); i++) {
    const row = data[i]
    if (row.length > 1) {
      const record: Partial<DeliveryRecord> = {}
      headers.forEach((header, idx) => {
        if (REQUIRED_COLUMNS.includes(header) && row[idx]) {
          const value = row[idx].replace(/['"]/g, '')
          if (NUMERIC_COLUMNS.includes(header)) {
            (record as Record<string, string | number>)[header] = parseFloat(value) || 0
          } else {
            (record as Record<string, string | number>)[header] = value
          }
        }
      })
      previewData.push(record)
    }
  }
  
  const isValid = missingColumns.length === 0 && numericErrors.length === 0
  
  return {
    isValid,
    totalRows: data.length - 1,
    validRows: data.length - 1 - numericErrors.length,
    missingColumns,
    extraColumns,
    numericErrors,
    previewData,
  }
}

export async function runPrediction(data: string[][]): Promise<PredictionResult> {
  await delay(1500)
  
  const totalRows = data.length - 1
  const highRiskDeliveries = Math.floor(totalRows * 0.15)
  
  return {
    totalRows,
    highRiskDeliveries,
    averageFailureProbability: 0.23,
    riskDistribution: [
      { level: 'low', count: Math.floor(totalRows * 0.62) },
      { level: 'medium', count: Math.floor(totalRows * 0.20) },
      { level: 'high', count: Math.floor(totalRows * 0.12) },
      { level: 'critical', count: Math.floor(totalRows * 0.06) },
    ],
  }
}

export async function runOptimization(data: string[][]): Promise<OptimizationResult> {
  await delay(2000)
  
  const totalRows = data.length - 1
  
  return {
    optimizedRoutes: Math.ceil(totalRows / 30),
    interventionsGenerated: Math.floor(totalRows * 0.18),
    estimatedDelayReduction: 23,
    costSavings: Math.floor(totalRows * 14.5),
  }
}

export async function getDashboardSummary(): Promise<KPIData> {
  await delay(300)
  return mockKPIData
}

export async function getDeliveryStops(): Promise<DeliveryStop[]> {
  await delay(400)
  return mockDeliveryStops
}

export async function getAlerts(): Promise<Alert[]> {
  await delay(300)
  return mockAlerts
}

export async function getFleetStatus(): Promise<FleetVehicle[]> {
  await delay(350)
  return mockFleetVehicles
}

export async function getRoutes(): Promise<RouteData[]> {
  await delay(500)
  
  return [
    {
      id: 'route-001',
      vehicleId: 'VAN-2847',
      stops: mockDeliveryStops,
      totalDistance: 45.2,
      totalTime: 240,
      optimizedDistance: 38.7,
      optimizedTime: 205,
      riskReduced: 23,
      failedStopsAvoided: 3,
      minutesSaved: 35,
      distanceChange: -6.5,
    },
  ]
}

export async function getInterventions(): Promise<Intervention[]> {
  await delay(300)
  return mockInterventions
}

export async function getDrivers(): Promise<Driver[]> {
  await delay(400)
  return mockDrivers
}

export async function sendSMS(stopId: string): Promise<{ success: boolean }> {
  await delay(800)
  return { success: true }
}

export async function callCustomer(stopId: string): Promise<{ success: boolean }> {
  await delay(500)
  return { success: true }
}

export async function rescheduleStop(stopId: string, newTime: string): Promise<{ success: boolean }> {
  await delay(600)
  return { success: true }
}

export async function reassignStop(stopId: string, driverId: string): Promise<{ success: boolean }> {
  await delay(700)
  return { success: true }
}

export async function markStopReviewed(stopId: string): Promise<{ success: boolean }> {
  await delay(300)
  return { success: true }
}

export async function requestLandmark(stopId: string): Promise<{ success: boolean }> {
  await delay(600)
  return { success: true }
}
