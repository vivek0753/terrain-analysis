"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

interface ProcessingStep {
  name: string
  icon: React.ComponentType<{ className?: string }>
  status: "completed" | "in-progress" | "pending" | "error"
}

interface ProcessingStatusProps {
  steps: ProcessingStep[]
  currentStep: number
}

export function ProcessingStatus({ steps, currentStep }: ProcessingStatusProps) {
  const getStatusIcon = (status: string, index: number) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-accent" />
      case "in-progress":
        return <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="outline" className="bg-accent/10 text-accent text-xs">
            Done
          </Badge>
        )
      case "in-progress":
        return (
          <Badge variant="outline" className="bg-primary/10 text-primary text-xs">
            Active
          </Badge>
        )
      case "error":
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive text-xs">
            Error
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="text-xs">
            Pending
          </Badge>
        )
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Processing Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon
            return (
              <div key={step.name} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="flex-shrink-0 mt-0.5">
                  <StepIcon
                    className={`h-5 w-5 ${
                      step.status === "completed"
                        ? "text-accent"
                        : step.status === "in-progress"
                          ? "text-primary"
                          : step.status === "error"
                            ? "text-destructive"
                            : "text-muted-foreground"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-foreground">{step.name}</p>
                    {getStatusIcon(step.status, index)}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Step {index + 1} of {steps.length}
                    </p>
                    {getStatusBadge(step.status)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
