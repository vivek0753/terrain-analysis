"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Play, CheckCircle, AlertCircle, Layers, Crosshair, Filter } from "lucide-react"

interface ImagePreprocessorProps {
  beforeImage?: File
  afterImage?: File
  onProcessingComplete: () => void
}

export function ImagePreprocessor({ beforeImage, afterImage, onProcessingComplete }: ImagePreprocessorProps) {
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [completed, setCompleted] = useState(false)

  const preprocessingSteps = [
    { name: "Geo-referencing", description: "Aligning coordinate systems", icon: Crosshair },
    { name: "Resolution Matching", description: "Normalizing image resolution", icon: Layers },
    { name: "Noise Reduction", description: "Removing artifacts and noise", icon: Filter },
    { name: "Cloud Removal", description: "Detecting and masking clouds", icon: AlertCircle },
  ]

  const startProcessing = async () => {
    if (!beforeImage || !afterImage) return

    setProcessing(true)
    setProgress(0)

    for (let i = 0; i < preprocessingSteps.length; i++) {
      setCurrentStep(preprocessingSteps[i].name)

      // Simulate processing time
      for (let j = 0; j <= 100; j += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setProgress((i * 100 + j) / preprocessingSteps.length)
      }
    }

    setProcessing(false)
    setCompleted(true)
    onProcessingComplete()
  }

  const canProcess = beforeImage && afterImage && !processing && !completed

  return (
    <div className="space-y-6">
      {/* Processing Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Preprocessing Configuration
          </CardTitle>
          <CardDescription>Configure preprocessing parameters for optimal analysis results</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="alignment" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="alignment">Alignment</TabsTrigger>
              <TabsTrigger value="normalization">Normalization</TabsTrigger>
              <TabsTrigger value="filtering">Filtering</TabsTrigger>
            </TabsList>

            <TabsContent value="alignment" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Coordinate System</label>
                  <Badge variant="outline">WGS84 / UTM</Badge>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Registration Method</label>
                  <Badge variant="outline">Feature-based</Badge>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="normalization" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Target Resolution</label>
                  <Badge variant="outline">10m/pixel</Badge>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Resampling Method</label>
                  <Badge variant="outline">Bilinear</Badge>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="filtering" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Noise Reduction</label>
                  <Badge variant="outline">Gaussian Filter</Badge>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cloud Detection</label>
                  <Badge variant="outline">Spectral Analysis</Badge>
                </div>
              </div>
            </TabsContent>
          </Tabs>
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
              {completed ? "Preprocessing Complete" : "Processing Images"}
            </CardTitle>
            <CardDescription>{completed ? "Images are ready for terrain analysis" : currentStep}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progress} className="w-full" />
              <div className="grid gap-2">
                {preprocessingSteps.map((step, index) => {
                  const stepProgress = Math.max(0, Math.min(100, (progress - index * 25) * 4))
                  const isCompleted = stepProgress >= 100
                  const isActive = stepProgress > 0 && stepProgress < 100

                  return (
                    <div key={step.name} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                      <step.icon
                        className={`h-4 w-4 ${
                          isCompleted ? "text-accent" : isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{step.name}</p>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                      {isCompleted && <CheckCircle className="h-4 w-4 text-accent" />}
                      {isActive && (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Start Processing Button */}
      {!processing && !completed && (
        <Button onClick={startProcessing} disabled={!canProcess} className="w-full" size="lg">
          <Play className="mr-2 h-4 w-4" />
          Start Preprocessing
        </Button>
      )}

      {completed && (
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-accent" />
            <p className="font-medium text-accent">Preprocessing Complete</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Images have been successfully aligned, normalized, and filtered. Ready for terrain classification and change
            detection.
          </p>
        </div>
      )}
    </div>
  )
}
