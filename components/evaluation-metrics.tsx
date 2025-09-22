"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { CheckCircle, Target, FileText, Download, Award, BarChart3 } from "lucide-react"

interface EvaluationMetricsProps {
  classificationResults?: any
  changeDetectionResults?: any
  onEvaluationComplete: () => void
}

interface MetricScore {
  metric: string
  score: number
  threshold: number
  status: "excellent" | "good" | "fair" | "poor"
  description: string
}

interface PerformanceReport {
  overallAccuracy: number
  classificationMetrics: MetricScore[]
  changeDetectionMetrics: MetricScore[]
  qualityAssessment: string
  recommendations: string[]
}

export function EvaluationMetrics({
  classificationResults,
  changeDetectionResults,
  onEvaluationComplete,
}: EvaluationMetricsProps) {
  const [evaluating, setEvaluating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [performanceReport, setPerformanceReport] = useState<PerformanceReport | null>(null)

  const evaluationSteps = [
    "Computing classification accuracy",
    "Calculating IoU scores",
    "Evaluating change detection precision",
    "Assessing model confidence",
    "Generating performance report",
  ]

  const startEvaluation = async () => {
    setEvaluating(true)
    setProgress(0)

    for (let i = 0; i < evaluationSteps.length; i++) {
      const stepDuration = 1500
      const steps = 20
      for (let j = 0; j <= steps; j++) {
        await new Promise((resolve) => setTimeout(resolve, stepDuration / steps))
        setProgress(((i * steps + j) / (evaluationSteps.length * steps)) * 100)
      }
    }

    // Generate mock evaluation results
    const mockReport: PerformanceReport = {
      overallAccuracy: 87.3,
      classificationMetrics: [
        {
          metric: "Overall Accuracy",
          score: 87.3,
          threshold: 85.0,
          status: "good",
          description: "Percentage of correctly classified pixels",
        },
        {
          metric: "Precision",
          score: 89.1,
          threshold: 80.0,
          status: "excellent",
          description: "True positives / (True positives + False positives)",
        },
        {
          metric: "Recall",
          score: 84.7,
          threshold: 80.0,
          status: "good",
          description: "True positives / (True positives + False negatives)",
        },
        {
          metric: "F1-Score",
          score: 86.8,
          threshold: 82.0,
          status: "good",
          description: "Harmonic mean of precision and recall",
        },
        {
          metric: "IoU (Intersection over Union)",
          score: 78.2,
          threshold: 75.0,
          status: "good",
          description: "Overlap between predicted and ground truth",
        },
      ],
      changeDetectionMetrics: [
        {
          metric: "Change Detection Accuracy",
          score: 82.5,
          threshold: 80.0,
          status: "good",
          description: "Accuracy of identifying changed areas",
        },
        {
          metric: "False Positive Rate",
          score: 12.3,
          threshold: 15.0,
          status: "good",
          description: "Percentage of incorrectly identified changes",
        },
        {
          metric: "Sensitivity",
          score: 88.9,
          threshold: 85.0,
          status: "good",
          description: "Ability to detect actual changes",
        },
        {
          metric: "Specificity",
          score: 91.2,
          threshold: 85.0,
          status: "excellent",
          description: "Ability to correctly identify unchanged areas",
        },
      ],
      qualityAssessment: "good",
      recommendations: [
        "Model performance meets operational standards for disaster response",
        "Consider additional training data for vegetation classification improvement",
        "Implement confidence thresholding for critical decision areas",
        "Regular model validation recommended for different disaster types",
      ],
    }

    setPerformanceReport(mockReport)
    setEvaluating(false)
    setCompleted(true)
    onEvaluationComplete()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "#22c55e"
      case "good":
        return "#059669"
      case "fair":
        return "#f59e0b"
      case "poor":
        return "#ef4444"
      default:
        return "#6b7280"
    }
  }

  const getStatusBadge = (status: string) => {
    const colors = {
      excellent: "bg-green-100 text-green-800",
      good: "bg-emerald-100 text-emerald-800",
      fair: "bg-yellow-100 text-yellow-800",
      poor: "bg-red-100 text-red-800",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const radarData = performanceReport
    ? [
        { metric: "Accuracy", score: performanceReport.classificationMetrics[0].score, fullMark: 100 },
        { metric: "Precision", score: performanceReport.classificationMetrics[1].score, fullMark: 100 },
        { metric: "Recall", score: performanceReport.classificationMetrics[2].score, fullMark: 100 },
        { metric: "F1-Score", score: performanceReport.classificationMetrics[3].score, fullMark: 100 },
        { metric: "IoU", score: performanceReport.classificationMetrics[4].score, fullMark: 100 },
        { metric: "Change Detection", score: performanceReport.changeDetectionMetrics[0].score, fullMark: 100 },
      ]
    : []

  const barData = performanceReport
    ? [
        ...performanceReport.classificationMetrics.map((m) => ({
          name: m.metric,
          score: m.score,
          threshold: m.threshold,
        })),
        ...performanceReport.changeDetectionMetrics.map((m) => ({
          name: m.metric,
          score: m.score,
          threshold: m.threshold,
        })),
      ]
    : []

  return (
    <div className="space-y-6">
      {/* Evaluation Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Model Performance Evaluation
          </CardTitle>
          <CardDescription>
            Comprehensive assessment of AI model accuracy and reliability for terrain analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Evaluation Method</label>
                <Badge variant="outline">Cross-Validation</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Test Dataset</label>
                <Badge variant="outline">Ground Truth Labels</Badge>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Metrics Standard</label>
                <Badge variant="outline">IEEE Standards</Badge>
              </div>
            </div>

            {!evaluating && !completed && (
              <Button onClick={startEvaluation} className="w-full" size="lg">
                <Target className="mr-2 h-4 w-4" />
                Start Model Evaluation
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Evaluation Progress */}
      {evaluating && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Evaluating Model Performance
            </CardTitle>
            <CardDescription>
              {evaluationSteps[Math.floor(progress / 20)] || "Completing evaluation..."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={progress} className="w-full" />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">{Math.round(progress)}% complete</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Evaluation Results */}
      {completed && performanceReport && (
        <div className="space-y-6">
          {/* Overall Performance Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Overall Performance Summary
              </CardTitle>
              <CardDescription>Comprehensive model performance assessment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Model Accuracy</span>
                    <Badge
                      variant="outline"
                      className={`${getStatusBadge(performanceReport.qualityAssessment)} font-bold`}
                    >
                      {performanceReport.overallAccuracy}%
                    </Badge>
                  </div>
                  <Progress value={performanceReport.overallAccuracy} className="w-full" />

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Quality Assessment</p>
                    <Badge
                      variant="outline"
                      className={`${getStatusBadge(performanceReport.qualityAssessment)} capitalize`}
                    >
                      {performanceReport.qualityAssessment} Performance
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium">Performance Radar</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="metric" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Performance" dataKey="score" stroke="#059669" fill="#059669" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Metrics */}
          <Tabs defaultValue="classification" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="classification">Classification Metrics</TabsTrigger>
              <TabsTrigger value="change-detection">Change Detection</TabsTrigger>
              <TabsTrigger value="comparison">Performance Comparison</TabsTrigger>
            </TabsList>

            <TabsContent value="classification" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Terrain Classification Performance</CardTitle>
                  <CardDescription>Detailed accuracy metrics for terrain type identification</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceReport.classificationMetrics.map((metric, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{metric.metric}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{metric.score.toFixed(1)}%</span>
                              <Badge variant="outline" className={`${getStatusBadge(metric.status)} text-xs`}>
                                {metric.status.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                          <Progress value={metric.score} className="mb-2" />
                          <p className="text-xs text-muted-foreground">{metric.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Threshold: {metric.threshold}% | Status:{" "}
                            {metric.score >= metric.threshold ? "Meets" : "Below"} standard
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="change-detection" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Change Detection Performance</CardTitle>
                  <CardDescription>Accuracy metrics for terrain change identification</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceReport.changeDetectionMetrics.map((metric, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{metric.metric}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{metric.score.toFixed(1)}%</span>
                              <Badge variant="outline" className={`${getStatusBadge(metric.status)} text-xs`}>
                                {metric.status.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                          <Progress value={metric.score} className="mb-2" />
                          <p className="text-xs text-muted-foreground">{metric.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Threshold: {metric.threshold}% | Status:{" "}
                            {metric.score >= metric.threshold ? "Meets" : "Below"} standard
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="comparison" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance vs Standards</CardTitle>
                  <CardDescription>Comparison of model performance against industry benchmarks</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="score" fill="#059669" name="Actual Score" />
                      <Bar dataKey="threshold" fill="#f59e0b" name="Minimum Threshold" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Performance Recommendations
              </CardTitle>
              <CardDescription>Expert recommendations for model optimization and deployment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {performanceReport.recommendations.map((recommendation, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{recommendation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Generation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-primary" />
                Generate Performance Report
              </CardTitle>
              <CardDescription>Export detailed evaluation results and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <FileText className="h-6 w-6 mb-2" />
                  <span>Detailed PDF Report</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col bg-transparent">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  <span>Metrics Summary</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {completed && (
        <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-accent" />
            <p className="font-medium text-accent">Model Evaluation Complete</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Performance assessment completed successfully. Model meets operational standards for disaster response
            applications.
          </p>
        </div>
      )}
    </div>
  )
}
