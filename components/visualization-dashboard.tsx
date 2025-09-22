"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"
import { Map, BarChart3, TrendingUp, Download, Share, Eye, Layers, AlertTriangle } from "lucide-react"

interface VisualizationDashboardProps {
  analysisResults?: any
  changeDetectionResults?: any
}

export function VisualizationDashboard({ analysisResults, changeDetectionResults }: VisualizationDashboardProps) {
  const [selectedVisualization, setSelectedVisualization] = useState("overview")
  const [mapView, setMapView] = useState("change-heatmap")

  // Mock data for visualizations
  const terrainChangeData = [
    { name: "Vegetation", before: 45.2, after: 28.7, change: -16.5 },
    { name: "Water", before: 12.3, after: 18.9, change: 6.6 },
    { name: "Urban", before: 23.1, after: 19.4, change: -3.7 },
    { name: "Soil", before: 15.8, after: 28.2, change: 12.4 },
    { name: "Infrastructure", before: 3.6, after: 4.8, change: 1.2 },
  ]

  const damageDistribution = [
    { name: "Critical", value: 25, color: "#dc2626" },
    { name: "High", value: 35, color: "#ef4444" },
    { name: "Medium", value: 28, color: "#f59e0b" },
    { name: "Low", value: 12, color: "#22c55e" },
  ]

  const timelineData = [
    { time: "Pre-Disaster", vegetation: 45.2, water: 12.3, urban: 23.1, infrastructure: 3.6 },
    { time: "Day 1", vegetation: 42.1, water: 14.2, urban: 22.3, infrastructure: 3.4 },
    { time: "Day 3", vegetation: 38.5, water: 16.1, urban: 21.1, infrastructure: 3.2 },
    { time: "Day 7", vegetation: 32.8, water: 17.8, urban: 20.2, infrastructure: 3.0 },
    { time: "Current", vegetation: 28.7, water: 18.9, urban: 19.4, infrastructure: 4.8 },
  ]

  const hotspotData = [
    { area: "Residential A", damage: 85, population: 12500, priority: "Critical" },
    { area: "Forest B", damage: 68, population: 0, priority: "High" },
    { area: "Commercial C", damage: 42, population: 3200, priority: "Medium" },
    { area: "Agricultural D", damage: 31, population: 850, priority: "Low" },
  ]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.dataKey}: {entry.value}%
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Dashboard Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Visualization Dashboard
          </CardTitle>
          <CardDescription>Interactive charts and maps for terrain analysis results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4">
              <Select value={selectedVisualization} onValueChange={setSelectedVisualization}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview Dashboard</SelectItem>
                  <SelectItem value="terrain-analysis">Terrain Analysis</SelectItem>
                  <SelectItem value="damage-assessment">Damage Assessment</SelectItem>
                  <SelectItem value="temporal-analysis">Temporal Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Visualization Content */}
      <Tabs value={selectedVisualization} onValueChange={setSelectedVisualization} className="space-y-6">
        {/* Overview Dashboard */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Key Metrics Cards */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Overall Damage</p>
                    <p className="text-2xl font-bold text-destructive">72.4%</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Vegetation Loss</p>
                    <p className="text-2xl font-bold text-red-600">36.5%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-red-600 rotate-180" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Affected Area</p>
                    <p className="text-2xl font-bold text-primary">1,247 km²</p>
                  </div>
                  <Map className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Critical Zones</p>
                    <p className="text-2xl font-bold text-accent">8</p>
                  </div>
                  <Eye className="h-8 w-8 text-accent" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Terrain Change Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Terrain Coverage Changes</CardTitle>
                <CardDescription>Before vs After comparison by terrain type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={terrainChangeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="before" fill="#059669" name="Before" />
                    <Bar dataKey="after" fill="#10b981" name="After" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Damage Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Damage Severity Distribution</CardTitle>
                <CardDescription>Breakdown of affected areas by severity level</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={damageDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {damageDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Terrain Analysis */}
        <TabsContent value="terrain-analysis" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Terrain Analysis</CardTitle>
              <CardDescription>Comprehensive breakdown of terrain changes and classifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Terrain Change Visualization */}
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="vegetation" stackId="1" stroke="#22c55e" fill="#22c55e" />
                    <Area type="monotone" dataKey="water" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                    <Area type="monotone" dataKey="urban" stackId="1" stroke="#ef4444" fill="#ef4444" />
                    <Area type="monotone" dataKey="infrastructure" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                  </AreaChart>
                </ResponsiveContainer>

                {/* Terrain Classification Results */}
                <div className="grid gap-4 md:grid-cols-2">
                  {terrainChangeData.map((terrain, index) => (
                    <div key={index} className="p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{terrain.name}</h4>
                        <Badge variant={terrain.change < 0 ? "destructive" : "default"}>
                          {terrain.change > 0 ? "+" : ""}
                          {terrain.change.toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Before:</span>
                          <span>{terrain.before}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>After:</span>
                          <span>{terrain.after}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Damage Assessment */}
        <TabsContent value="damage-assessment" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Interactive Map */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5 text-primary" />
                  Damage Heatmap
                </CardTitle>
                <CardDescription>Interactive visualization of affected areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Select value={mapView} onValueChange={setMapView}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="change-heatmap">Change Heatmap</SelectItem>
                      <SelectItem value="damage-overlay">Damage Overlay</SelectItem>
                      <SelectItem value="before-after">Before/After Comparison</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="relative h-80 bg-gradient-to-br from-green-100 via-yellow-50 to-red-100 rounded-lg border overflow-hidden">
                    {/* Simulated map with damage indicators */}
                    <div className="absolute inset-0">
                      {/* Critical damage areas */}
                      <div className="absolute top-16 left-20 h-12 w-16 bg-red-600/70 rounded-lg animate-pulse" />
                      <div className="absolute top-32 right-24 h-8 w-12 bg-red-500/60 rounded-lg animate-pulse" />

                      {/* High damage areas */}
                      <div className="absolute bottom-20 left-16 h-10 w-14 bg-orange-500/60 rounded-lg" />
                      <div className="absolute top-24 left-32 h-6 w-10 bg-orange-400/50 rounded-lg" />

                      {/* Medium damage areas */}
                      <div className="absolute bottom-32 right-20 h-8 w-8 bg-yellow-500/50 rounded-lg" />
                      <div className="absolute top-40 right-32 h-6 w-12 bg-yellow-400/40 rounded-lg" />
                    </div>

                    <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded text-xs">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 bg-red-600 rounded" />
                          <span>Critical</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 bg-orange-500 rounded" />
                          <span>High</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 bg-yellow-500 rounded" />
                          <span>Medium</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotspot Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Critical Hotspots</CardTitle>
                <CardDescription>Priority areas requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hotspotData.map((hotspot, index) => (
                    <div key={index} className="p-4 rounded-lg bg-muted/50">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{hotspot.area}</h4>
                        <Badge
                          variant="outline"
                          className={
                            hotspot.priority === "Critical"
                              ? "bg-red-100 text-red-800"
                              : hotspot.priority === "High"
                                ? "bg-orange-100 text-orange-800"
                                : hotspot.priority === "Medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                          }
                        >
                          {hotspot.priority}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Damage Level:</span>
                          <span className="font-medium">{hotspot.damage}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Population:</span>
                          <span>{hotspot.population.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Temporal Analysis */}
        <TabsContent value="temporal-analysis" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Temporal Change Analysis</CardTitle>
              <CardDescription>Evolution of terrain changes over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="vegetation" stroke="#22c55e" strokeWidth={3} />
                  <Line type="monotone" dataKey="water" stroke="#3b82f6" strokeWidth={3} />
                  <Line type="monotone" dataKey="urban" stroke="#ef4444" strokeWidth={3} />
                  <Line type="monotone" dataKey="infrastructure" stroke="#8b5cf6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" />
            Export & Sharing Options
          </CardTitle>
          <CardDescription>Generate reports and share analysis results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Download className="h-6 w-6 mb-2" />
              <span>PDF Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Share className="h-6 w-6 mb-2" />
              <span>Share Dashboard</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Layers className="h-6 w-6 mb-2" />
              <span>Export Data</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
