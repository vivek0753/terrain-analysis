"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Zap,
  Play,
  CheckCircle,
  TreePine,
  Droplets,
  Building,
  Mountain,
  Eye,
  BarChart3,
} from "lucide-react"

interface ChangeDetectorProps {
  beforeClassification?: any[]
  afterClassification?: any[]
  onDetectionComplete: () => void
}

interface ChangeResult {
  terrainType: string
  beforeArea: number
  afterArea: number
  changePercent: number
  changeType: "increase" | "decrease" | "stable"
  severity: "low" | "medium" | "high" | "critical"
  icon: React.ComponentType<{ className?: string }>
  color: string
}

interface HotspotArea {
  id: string
  name: string
  changeType: string
  severity: "low" | "medium" | "high" | "critical"
  affectedArea: number
  coordinates: { x: number; y: number }
}

export function ChangeDetector({
  beforeClassification,
  afterClassification,
  onDetectionComplete,
}: ChangeDetectorProps) {
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [completed, setCompleted] = useState(false)
  const [changeResults, setChangeResults] = useState<ChangeResult[]>([])
  const [hotspots, setHotspots] = useState<HotspotArea[]>([])
  const [sensitivityThreshold, setSensitivityThreshold] = useState([15])
  const [overallDamageScore, setOverallDamageScore] = useState(0)

  const detectionSteps = [
    "Aligning classification maps",
    "Computing pixel-wise differences",
    "Identifying change hotspots",
    "Calculating damage severity",
    "Generating change statistics",
  ]

  const terrainIcons = {
    vegetation: TreePine,
    water: Droplets,
    urban: Building,
    soil: Mountain,
    infrastructure: Building,
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "#22c55e"
      case "medium":
        return "#f59e0b"
      case "high":
        return "#ef4444"
      case "critical":
        return "#dc2626"
      default:
        return "#6b7280"
    }
  }

  const getSeverityBadge = (severity: string) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
      critical: "bg-red-200 text-red-900",
    }
    return colors[severity as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const startChangeDetection = async () => {
    setProcessing(true)
    setProgress(0)
    setChangeResults([])
    setHotspots([])

    for (let i = 0; i < detectionSteps.length; i++) {
      setCurrentStep(detectionSteps[i])

      const stepDuration = i === 1 ? 3000 : i === 2 ? 2500 : 1500
      const steps = 20
      for (let j = 0; j <= steps; j++) {
        await new Promise((resolve) => setTimeout(resolve, stepDuration / steps))
        setProgress(((i * steps + j) / (detectionSteps.length * steps)) * 100)
      }
    }

    // Simulate change detection results
    const mockResults: ChangeResult[] = [
      {
        terrainType: "Vegetation",
        beforeArea: 45.2,
        afterArea: 28.7,
        changePercent: -36.5,
        changeType: "decrease",
        severity: "high",
        icon: TreePine,
        color: "#22c55e",
      },
      {
        terrainType: "Water Bodies",
        beforeArea: 12.3,
        afterArea: 18.9,
        changePercent: 53.7,
        changeType: "increase",
        severity: "medium",
        icon: Droplets,
        color: "#3b82f6",
      },
      {
        terrainType: "Urban Areas",
        beforeArea: 23.1,
        afterArea: 19.4,
        changePercent: -16.0,
        changeType: "decrease",
        severity: "critical",
        icon: Building,
        color: "#ef4444",
      },
      {
        terrainType: "Bare Soil",
        beforeArea: 15.8,
        afterArea: 28.2,
        changePercent: 78.5,
        changeType: "increase",
        severity: "high",
        icon: Mountain,
        color: "#a3a3a3",
      },
      {
        terrainType: "Infrastructure",
        beforeArea: 3.6,
        afterArea: 4.8,
        changePercent: 33.3,
        changeType: "increase",
        severity: "low",
        icon: Building,
        color: "#8b5cf6",
      },
    ]

    const mockHotspots: HotspotArea[] = [
      {
        id: "h1",
        name: "Residential District A",
        changeType: "Infrastructure Damage",
        severity: "critical",
        affectedArea: 85.2,
        coordinates: { x: 120, y: 80 },
      },
      {
        id: "h2",
        name: "Forest Area B",
        changeType: "Vegetation Loss",
        severity: "high",
        affectedArea: 67.8,
        coordinates: { x: 200, y: 150 },
      },
      {
        id: "h3",
        name: "Riverbank C",
        changeType: "Flooding",
        severity: "medium",
        affectedArea: 42.1,
        coordinates: { x: 80, y: 200 },
      },
    ]

    setChangeResults(mockResults)
    setHotspots(mockHotspots)
    setOverallDamageScore(72.4)
    setProcessing(false)
    setCompleted(true)
    onDetectionComplete()
  }

  const canProcess = !processing && !completed

  return (
    <div className="space-y-6">
      {/* Detection Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            Change Detection Configuration
          </CardTitle>
          <CardDescription>Configure sensitivity and parameters for change detection analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Change Sensitivity Threshold: {sensitivityThreshold[0]}%</label>
              <Slider
                value={sensitivityThreshold}
                onValueChange={setSensitivityThreshold}
                max={50}
                min={5}
                step={5}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Lower values detect smaller changes, higher values focus on major changes
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Detection Method</label>
                <Badge variant="outline">Pixel-wise Comparison</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Spatial Resolution</label>
                <Badge variant="outline">10m/pixel</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Temporal Analysis</label>
                <Badge variant="outline">Before/After</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Processing Status */}
      {(processing || completed) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {completed ? (
                <CheckCircle className="h-5 w-5 text-accent" />
              ) : (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              )}
              {completed ? "Change Detection Complete" : "Analyzing Changes"}
            </CardTitle>
            <CardDescription>
              {completed ? "Terrain changes have been successfully identified" : currentStep}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progress} className="w-full" />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {completed ? "100%" : `${Math.round(progress)}%`} complete
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Change Detection Results */}
      {completed && (
        <div className="space-y-6">
          {/* Overall Damage Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Overall Damage Assessment
              </CardTitle>
              <CardDescription>Comprehensive impact analysis across all terrain types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Damage Score</span>
                  <Badge variant="outline" className={`${getSeverityBadge("high")} font-bold`}>
                    {overallDamageScore}% Severe Impact
                  </Badge>
                </div>
                <Progress value={overallDamageScore} className="w-full" />
                <p className="text-xs text-muted-foreground">
                  Based on terrain changes, infrastructure damage, and environmental impact
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Change Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Terrain Change Analysis
              </CardTitle>
              <CardDescription>Detailed breakdown of changes by terrain type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {changeResults.map((result, index) => {
                  const ResultIcon = result.icon
                  const ChangeIcon = result.changeType === "increase" ? TrendingUp : TrendingDown

                  return (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                          style={{ backgroundColor: result.color }}
                        >
                          <ResultIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{result.terrainType}</p>
                          <p className="text-sm text-muted-foreground">
                            {result.beforeArea.toFixed(1)}% → {result.afterArea.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <ChangeIcon
                              className={`h-4 w-4 ${
                                result.changeType === "increase" ? "text-blue-600" : "text-red-600"
                              }`}
                            />
                            <span
                              className={`font-medium ${
                                result.changeType === "increase" ? "text-blue-600" : "text-red-600"
                              }`}
                            >
                              {Math.abs(result.changePercent).toFixed(1)}%
                            </span>
                          </div>
                          <Badge variant="outline" className={`${getSeverityBadge(result.severity)} text-xs mt-1`}>
                            {result.severity.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Change Hotspots */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                Critical Change Hotspots
              </CardTitle>
              <CardDescription>Areas with the most significant terrain changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Hotspot Map Visualization */}
                <div className="relative h-64 bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/25 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-yellow-50 to-red-100">
                    {hotspots.map((hotspot) => (
                      <div
                        key={hotspot.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `${hotspot.coordinates.x}px`,
                          top: `${hotspot.coordinates.y}px`,
                        }}
                      >
                        <div
                          className={`h-6 w-6 rounded-full border-2 border-white shadow-lg animate-pulse`}
                          style={{ backgroundColor: getSeverityColor(hotspot.severity) }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-2 left-2 text-xs text-muted-foreground bg-white/80 px-2 py-1 rounded">
                    Satellite View - Change Hotspots
                  </div>
                </div>

                {/* Hotspot Details */}
                <div className="space-y-3">
                  {hotspots.map((hotspot) => (
                    <div key={hotspot.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div
                          className="h-4 w-4 rounded-full border border-white"
                          style={{ backgroundColor: getSeverityColor(hotspot.severity) }}
                        />
                        <div>
                          <p className="font-medium">{hotspot.name}</p>
                          <p className="text-sm text-muted-foreground">{hotspot.changeType}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{hotspot.affectedArea}%</p>
                        <Badge variant="outline" className={`${getSeverityBadge(hotspot.severity)} text-xs`}>
                          {hotspot.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Start Detection Button */}
      {!processing && !completed && (
        <Button onClick={startChangeDetection} disabled={!canProcess} className="w-full" size="lg">
          <Play className="mr-2 h-4 w-4" />
          Start Change Detection
        </Button>
      )}

      {completed && (
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-accent" />
            <p className="font-medium text-accent">Change Detection Complete</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Terrain changes have been analyzed and critical hotspots identified. Ready for visualization and reporting.
          </p>
        </div>
      )}
    </div>
  )
}
