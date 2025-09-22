"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Brain, Layers, TreePine, Droplets, Building, Mountain, Play, CheckCircle } from "lucide-react"

interface TerrainClassifierProps {
  beforeImage?: File
  afterImage?: File
  onClassificationComplete: () => void
}

interface TerrainClass {
  id: string
  name: string
  color: string
  icon: React.ComponentType<{ className?: string }>
  confidence: number
  area: number
}

export function TerrainClassifier({ beforeImage, afterImage, onClassificationComplete }: TerrainClassifierProps) {
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [completed, setCompleted] = useState(false)
  const [selectedModel, setSelectedModel] = useState("unet-resnet50")
  const [classificationResults, setClassificationResults] = useState<TerrainClass[]>([])

  const modelOptions = [
    { value: "unet-resnet50", label: "U-Net + ResNet50", description: "High accuracy, moderate speed" },
    { value: "deeplabv3", label: "DeepLabV3+", description: "Excellent for fine details" },
    { value: "segformer", label: "SegFormer", description: "Transformer-based, latest technology" },
  ]

  const terrainClasses: TerrainClass[] = [
    { id: "vegetation", name: "Vegetation", color: "#22c55e", icon: TreePine, confidence: 0, area: 0 },
    { id: "water", name: "Water Bodies", color: "#3b82f6", icon: Droplets, confidence: 0, area: 0 },
    { id: "urban", name: "Urban Areas", color: "#ef4444", icon: Building, confidence: 0, area: 0 },
    { id: "soil", name: "Bare Soil", color: "#a3a3a3", icon: Mountain, confidence: 0, area: 0 },
    { id: "infrastructure", name: "Infrastructure", color: "#8b5cf6", icon: Building, confidence: 0, area: 0 },
  ]

  const classificationSteps = [
    "Loading AI model",
    "Extracting image features",
    "Running semantic segmentation",
    "Classifying terrain types",
    "Calculating confidence scores",
  ]

  const startClassification = async () => {
    if (!beforeImage || !afterImage) return

    setProcessing(true)
    setProgress(0)
    setClassificationResults([])

    for (let i = 0; i < classificationSteps.length; i++) {
      setCurrentStep(classificationSteps[i])

      // Simulate processing with realistic timing
      const stepDuration = i === 0 ? 2000 : i === 2 ? 3000 : 1500
      const steps = 20
      for (let j = 0; j <= steps; j++) {
        await new Promise((resolve) => setTimeout(resolve, stepDuration / steps))
        setProgress(((i * steps + j) / (classificationSteps.length * steps)) * 100)
      }
    }

    // Simulate classification results
    const results = terrainClasses.map((terrain) => ({
      ...terrain,
      confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      area: Math.random() * 40 + 10, // 10-50% area coverage
    }))

    setClassificationResults(results)
    setProcessing(false)
    setCompleted(true)
    onClassificationComplete()
  }

  const canProcess = beforeImage && afterImage && !processing && !completed

  return (
    <div className="space-y-6">
      {/* Model Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Model Configuration
          </CardTitle>
          <CardDescription>Select the deep learning model for terrain classification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Classification Model</label>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {modelOptions.map((model) => (
                    <SelectItem key={model.value} value={model.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{model.label}</span>
                        <span className="text-xs text-muted-foreground">{model.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Input Resolution</label>
                <Badge variant="outline">512x512</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Batch Size</label>
                <Badge variant="outline">4</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confidence Threshold</label>
                <Badge variant="outline">0.7</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terrain Classes Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Terrain Classification Classes
          </CardTitle>
          <CardDescription>AI model will identify and classify these terrain types</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {terrainClasses.map((terrain) => {
              const TerrainIcon = terrain.icon
              return (
                <div key={terrain.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: terrain.color }}
                  >
                    <TerrainIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{terrain.name}</p>
                    <p className="text-xs text-muted-foreground">Auto-detected</p>
                  </div>
                </div>
              )
            })}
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
              {completed ? "Classification Complete" : "Running AI Classification"}
            </CardTitle>
            <CardDescription>
              {completed ? "Terrain types have been successfully identified" : currentStep}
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

      {/* Classification Results */}
      {completed && classificationResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              Classification Results
            </CardTitle>
            <CardDescription>Terrain types identified in both before and after images</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="before" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="before">Before Disaster</TabsTrigger>
                <TabsTrigger value="after">After Disaster</TabsTrigger>
              </TabsList>

              <TabsContent value="before" className="space-y-4">
                <div className="space-y-3">
                  {classificationResults.map((result) => {
                    const ResultIcon = result.icon
                    return (
                      <div
                        key={`before-${result.id}`}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: result.color }}
                          >
                            <ResultIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{result.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(result.confidence * 100).toFixed(1)}% confidence
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{result.area.toFixed(1)}%</p>
                          <p className="text-xs text-muted-foreground">coverage</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="after" className="space-y-4">
                <div className="space-y-3">
                  {classificationResults.map((result) => {
                    const ResultIcon = result.icon
                    // Simulate different values for after disaster
                    const afterArea =
                      result.id === "vegetation"
                        ? result.area * 0.6
                        : result.id === "water"
                          ? result.area * 1.3
                          : result.area * 0.9
                    return (
                      <div
                        key={`after-${result.id}`}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                            style={{ backgroundColor: result.color }}
                          >
                            <ResultIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{result.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {(result.confidence * 100).toFixed(1)}% confidence
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{afterArea.toFixed(1)}%</p>
                          <p className="text-xs text-muted-foreground">coverage</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Start Classification Button */}
      {!processing && !completed && (
        <Button onClick={startClassification} disabled={!canProcess} className="w-full" size="lg">
          <Play className="mr-2 h-4 w-4" />
          Start AI Classification
        </Button>
      )}

      {completed && (
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-accent" />
            <p className="font-medium text-accent">Terrain Classification Complete</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            AI model has successfully identified terrain types in both images. Ready for change detection analysis.
          </p>
        </div>
      )}
    </div>
  )
}
