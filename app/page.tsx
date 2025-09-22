"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Satellite, MapPin, BarChart3, AlertTriangle, CheckCircle } from "lucide-react"
import { ImageUploader } from "@/components/image-uploader"
import { ImagePreprocessor } from "@/components/image-preprocessor"
import { ProcessingStatus } from "@/components/processing-status"
import { TerrainClassifier } from "@/components/terrain-classifier"
import { ChangeDetector } from "@/components/change-detector"
import { VisualizationDashboard } from "@/components/visualization-dashboard"
import { EvaluationMetrics } from "@/components/evaluation-metrics"

export default function TerrainAnalysisSystem() {
  const [activeTab, setActiveTab] = useState("upload")
  const [processingStep, setProcessingStep] = useState(0)
  const [uploadedImages, setUploadedImages] = useState<{ before?: File; after?: File }>({})

  const processingSteps = [
    { name: "Image Upload", icon: Upload, status: "completed" },
    { name: "Preprocessing", icon: Satellite, status: "completed" },
    { name: "Feature Extraction", icon: MapPin, status: "completed" },
    { name: "Change Detection", icon: AlertTriangle, status: "completed" },
    { name: "Analysis Complete", icon: CheckCircle, status: "completed" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Satellite className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Terrain Analysis System</h1>
                <p className="text-sm text-muted-foreground">Professional disaster response analysis</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-accent/10 text-accent">
              <BarChart3 className="mr-1 h-3 w-3" />
              Analysis Complete
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Processing Status Sidebar */}
          <div className="lg:col-span-1">
            <ProcessingStatus steps={processingSteps} currentStep={processingStep} />
          </div>

          {/* Main Analysis Area */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="upload">Upload</TabsTrigger>
                <TabsTrigger value="preprocess">Process</TabsTrigger>
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="evaluation">Evaluation</TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="h-5 w-5 text-primary" />
                      Image Data Upload
                    </CardTitle>
                    <CardDescription>
                      Upload before and after satellite images for terrain analysis. Supported formats: JPEG, PNG, TIFF,
                      GeoTIFF
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImageUploader onImagesUploaded={setUploadedImages} uploadedImages={uploadedImages} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preprocess" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Satellite className="h-5 w-5 text-primary" />
                      Image Preprocessing Pipeline
                    </CardTitle>
                    <CardDescription>Align, normalize, and prepare images for analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ImagePreprocessor
                      beforeImage={uploadedImages.before}
                      afterImage={uploadedImages.after}
                      onProcessingComplete={() => setProcessingStep(2)}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analysis" className="space-y-6">
                <Tabs defaultValue="classification" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="classification">Terrain Classification</TabsTrigger>
                    <TabsTrigger value="change-detection">Change Detection</TabsTrigger>
                  </TabsList>

                  <TabsContent value="classification">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          AI Terrain Classification
                        </CardTitle>
                        <CardDescription>Deep learning model for terrain type identification</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <TerrainClassifier
                          beforeImage={uploadedImages.before}
                          afterImage={uploadedImages.after}
                          onClassificationComplete={() => setProcessingStep(3)}
                        />
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="change-detection">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-primary" />
                          Change Detection Analysis
                        </CardTitle>
                        <CardDescription>Identify and quantify terrain changes between images</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ChangeDetector
                          beforeClassification={[]}
                          afterClassification={[]}
                          onDetectionComplete={() => setProcessingStep(4)}
                        />
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </TabsContent>

              <TabsContent value="results" className="space-y-6">
                <VisualizationDashboard analysisResults={{}} changeDetectionResults={{}} />
              </TabsContent>

              <TabsContent value="evaluation" className="space-y-6">
                <EvaluationMetrics
                  classificationResults={{}}
                  changeDetectionResults={{}}
                  onEvaluationComplete={() => console.log("Evaluation complete")}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
