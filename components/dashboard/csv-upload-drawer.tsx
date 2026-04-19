'use client'

import { useState, useCallback } from 'react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Upload,
  FileText,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trash2,
  Play,
  Sparkles,
  FileSpreadsheet,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { uploadDataset, validateDataset, runPrediction, runOptimization } from '@/services/api'
import type { CSVValidationResult, PredictionResult, OptimizationResult, DeliveryRecord } from '@/lib/types'

interface CSVUploadDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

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

export function CSVUploadDrawer({ open, onOpenChange }: CSVUploadDrawerProps) {
  const [file, setFile] = useState<File | null>(null)
  const [rawData, setRawData] = useState<string[][] | null>(null)
  const [validation, setValidation] = useState<CSVValidationResult | null>(null)
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [optimization, setOptimization] = useState<OptimizationResult | null>(null)
  const [isLoading, setIsLoading] = useState<'upload' | 'validate' | 'predict' | 'optimize' | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleFileSelect = useCallback(async (selectedFile: File) => {
    if (!selectedFile.name.endsWith('.csv')) {
      return
    }

    setFile(selectedFile)
    setValidation(null)
    setPrediction(null)
    setOptimization(null)
    setIsLoading('upload')

    try {
      const result = await uploadDataset(selectedFile)
      setRawData(result.data)
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setIsLoading(null)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile) {
        handleFileSelect(droppedFile)
      }
    },
    [handleFileSelect]
  )

  const handleValidate = async () => {
    if (!rawData) return
    setIsLoading('validate')
    try {
      const result = await validateDataset(rawData)
      setValidation(result)
    } catch (error) {
      console.error('Validation failed:', error)
    } finally {
      setIsLoading(null)
    }
  }

  const handlePredict = async () => {
    if (!rawData || !validation?.isValid) return
    setIsLoading('predict')
    try {
      const result = await runPrediction(rawData)
      setPrediction(result)
    } catch (error) {
      console.error('Prediction failed:', error)
    } finally {
      setIsLoading(null)
    }
  }

  const handleOptimize = async () => {
    if (!rawData || !validation?.isValid) return
    setIsLoading('optimize')
    try {
      const result = await runOptimization(rawData)
      setOptimization(result)
    } catch (error) {
      console.error('Optimization failed:', error)
    } finally {
      setIsLoading(null)
    }
  }

  const handleClear = () => {
    setFile(null)
    setRawData(null)
    setValidation(null)
    setPrediction(null)
    setOptimization(null)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full border-zinc-800 bg-zinc-950 p-0 sm:max-w-xl"
      >
        <ScrollArea className="h-full">
          <div className="p-6">
            <SheetHeader className="mb-6">
              <SheetTitle className="flex items-center gap-2 text-xl text-white">
                <FileSpreadsheet className="h-5 w-5 text-emerald-400" />
                Upload Dataset
              </SheetTitle>
              <SheetDescription className="text-zinc-400">
                Upload a CSV file to run AI predictions and route optimization
              </SheetDescription>
            </SheetHeader>

            {/* Drop Zone */}
            <div
              onDragOver={e => {
                e.preventDefault()
                setIsDragOver(true)
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={cn(
                'relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-all',
                isDragOver
                  ? 'border-emerald-500 bg-emerald-500/10'
                  : file
                    ? 'border-emerald-500/50 bg-emerald-500/5'
                    : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
              )}
            >
              {file ? (
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/20">
                    <FileText className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{file.name}</p>
                    <p className="text-sm text-zinc-400">
                      {(file.size / 1024).toFixed(1)} KB
                      {rawData && ` • ${rawData.length - 1} rows`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-2 text-zinc-400 hover:bg-zinc-800 hover:text-red-400"
                    onClick={handleClear}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="mb-4 h-10 w-10 text-zinc-500" />
                  <p className="mb-2 text-center text-sm text-zinc-300">
                    Drag and drop your CSV file here
                  </p>
                  <p className="mb-4 text-center text-xs text-zinc-500">or</p>
                  <label>
                    <input
                      type="file"
                      accept=".csv"
                      className="hidden"
                      onChange={e => {
                        const f = e.target.files?.[0]
                        if (f) handleFileSelect(f)
                      }}
                    />
                    <Button
                      variant="outline"
                      className="border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                      asChild
                    >
                      <span>Choose File</span>
                    </Button>
                  </label>
                </>
              )}
              {isLoading === 'upload' && (
                <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-zinc-950/80">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
                </div>
              )}
            </div>

            {/* Required Columns */}
            <div className="mt-6">
              <h4 className="mb-3 text-sm font-medium text-white">Required Columns</h4>
              <div className="flex flex-wrap gap-1.5">
                {REQUIRED_COLUMNS.map(col => (
                  <Badge
                    key={col}
                    variant="outline"
                    className={cn(
                      'text-xs',
                      validation
                        ? validation.missingColumns.includes(col)
                          ? 'border-red-500/30 bg-red-500/10 text-red-400'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                        : 'border-zinc-700 text-zinc-400'
                    )}
                  >
                    {col}
                    {validation && !validation.missingColumns.includes(col) && (
                      <CheckCircle2 className="ml-1 h-3 w-3" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Numeric Columns */}
            <div className="mt-4">
              <h4 className="mb-3 text-sm font-medium text-white">Numeric Columns</h4>
              <div className="flex flex-wrap gap-1.5">
                {NUMERIC_COLUMNS.map(col => (
                  <Badge
                    key={col}
                    variant="outline"
                    className="border-zinc-700 text-xs text-zinc-400"
                  >
                    {col}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Validation Results */}
            {validation && (
              <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="flex items-center gap-2 font-medium text-white">
                    {validation.isValid ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        Validation Passed
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-red-400" />
                        Validation Failed
                      </>
                    )}
                  </h4>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-zinc-400">Total Rows</span>
                    <p className="text-lg font-bold text-white">{validation.totalRows}</p>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3">
                    <span className="text-zinc-400">Valid Rows</span>
                    <p className="text-lg font-bold text-emerald-400">{validation.validRows}</p>
                  </div>
                </div>

                {validation.missingColumns.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm text-red-400">
                      Missing: {validation.missingColumns.join(', ')}
                    </p>
                  </div>
                )}

                {validation.extraColumns.length > 0 && (
                  <div className="mt-2">
                    <p className="text-sm text-amber-400">
                      Extra: {validation.extraColumns.join(', ')}
                    </p>
                  </div>
                )}

                {validation.numericErrors.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-2 text-sm text-red-400">
                      {validation.numericErrors.length} numeric format errors
                    </p>
                    <div className="max-h-24 overflow-auto rounded bg-zinc-800/50 p-2 text-xs">
                      {validation.numericErrors.slice(0, 5).map((err, i) => (
                        <p key={i} className="text-zinc-400">
                          Row {err.row}: {err.column} = &quot;{err.value}&quot;
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Data Preview */}
            {validation && validation.previewData.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-medium text-white">
                  Preview (First {validation.previewData.length} rows)
                </h4>
                <div className="overflow-auto rounded-lg border border-zinc-800">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-zinc-800 hover:bg-transparent">
                        {Object.keys(validation.previewData[0] || {})
                          .slice(0, 5)
                          .map(col => (
                            <TableHead key={col} className="text-xs text-zinc-400">
                              {col}
                            </TableHead>
                          ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {validation.previewData.slice(0, 5).map((row, i) => (
                        <TableRow key={i} className="border-zinc-800 hover:bg-zinc-800/50">
                          {Object.values(row as Record<string, string | number>)
                            .slice(0, 5)
                            .map((val, j) => (
                              <TableCell key={j} className="py-2 text-xs text-zinc-300">
                                {String(val)}
                              </TableCell>
                            ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* Prediction Results */}
            {prediction && (
              <div className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
                <h4 className="mb-3 flex items-center gap-2 font-medium text-white">
                  <Sparkles className="h-5 w-5 text-emerald-400" />
                  Prediction Results
                </h4>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-white">{prediction.totalRows}</p>
                    <span className="text-xs text-zinc-400">Total Rows</span>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-red-400">{prediction.highRiskDeliveries}</p>
                    <span className="text-xs text-zinc-400">High Risk</span>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-amber-400">
                      {Math.round(prediction.averageFailureProbability * 100)}%
                    </p>
                    <span className="text-xs text-zinc-400">Avg Risk</span>
                  </div>
                </div>
              </div>
            )}

            {/* Optimization Results */}
            {optimization && (
              <div className="mt-4 rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
                <h4 className="mb-3 flex items-center gap-2 font-medium text-white">
                  <Play className="h-5 w-5 text-blue-400" />
                  Optimization Results
                </h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-white">{optimization.optimizedRoutes}</p>
                    <span className="text-xs text-zinc-400">Routes Optimized</span>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-emerald-400">
                      {optimization.interventionsGenerated}
                    </p>
                    <span className="text-xs text-zinc-400">Interventions</span>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-emerald-400">
                      -{optimization.estimatedDelayReduction}%
                    </p>
                    <span className="text-xs text-zinc-400">Delay Reduction</span>
                  </div>
                  <div className="rounded-lg bg-zinc-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-emerald-400">
                      ${optimization.costSavings.toLocaleString()}
                    </p>
                    <span className="text-xs text-zinc-400">Cost Savings</span>
                  </div>
                </div>
              </div>
            )}

            <Separator className="my-6 bg-zinc-800" />

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                onClick={handleValidate}
                disabled={!rawData || isLoading !== null}
              >
                {isLoading === 'validate' ? 'Validating...' : 'Validate Data'}
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                onClick={handlePredict}
                disabled={!validation?.isValid || isLoading !== null}
              >
                {isLoading === 'predict' ? 'Running...' : 'Run Prediction'}
              </Button>
              <Button
                className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={handleOptimize}
                disabled={!validation?.isValid || isLoading !== null}
              >
                {isLoading === 'optimize' ? 'Optimizing...' : 'Run Optimization'}
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
