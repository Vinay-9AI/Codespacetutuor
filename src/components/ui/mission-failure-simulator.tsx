"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  AlertTriangle, 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  AlertCircle, 
  Activity, 
  Gauge, 
  TrendingDown, 
  Clock, 
  Target, 
  Rocket, 
  Cpu, 
  Fuel, 
  Radio, 
  Shield, 
  Thermometer, 
  BatteryWarning,
  Settings,
  BookOpen,
  Eye,
  Users,
  ChevronRight,
  PlayCircle,
  PauseCircle,
  SkipBack,
  SkipForward
} from 'lucide-react'

interface MissionFailure {
  id: string
  name: string
  description: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  systems: string[]
  timeline: number
  consequences: string[]
  historicalExample?: string
}

interface SystemStatus {
  id: string
  name: string
  status: 'nominal' | 'warning' | 'critical' | 'offline'
  value: number
  unit: string
  icon: React.ReactNode
}

const MISSION_FAILURES: MissionFailure[] = [
  {
    id: 'apollo13',
    name: 'Oxygen Tank Explosion',
    description: 'Service module oxygen tank ruptures, causing power and life support failures',
    severity: 'critical',
    systems: ['Power', 'Life Support', 'Communications'],
    timeline: 56,
    consequences: ['Loss of primary power', 'CO2 scrubber failure', 'Navigation system offline'],
    historicalExample: 'Apollo 13 Mission'
  },
  {
    id: 'challenger',
    name: 'O-Ring Seal Failure',
    description: 'Primary O-ring fails in cold weather, causing SRB joint breach',
    severity: 'critical',
    systems: ['Propulsion', 'Structural'],
    timeline: 73,
    consequences: ['Structural failure', 'Mission termination', 'Crew loss'],
    historicalExample: 'Space Shuttle Challenger'
  },
  {
    id: 'mars_climate',
    name: 'Unit Conversion Error',
    description: 'Navigation software uses imperial units instead of metric',
    severity: 'critical',
    systems: ['Navigation', 'Flight Control'],
    timeline: 286,
    consequences: ['Incorrect trajectory', 'Atmospheric entry failure', 'Mission loss'],
    historicalExample: 'Mars Climate Orbiter'
  },
  {
    id: 'hubble_mirror',
    name: 'Primary Mirror Spherical Aberration',
    description: 'Manufacturing error causes mirror to be incorrectly shaped',
    severity: 'high',
    systems: ['Optics', 'Imaging'],
    timeline: 0,
    consequences: ['Blurred images', 'Reduced scientific capability', 'Mission objectives compromised'],
    historicalExample: 'Hubble Space Telescope'
  },
  {
    id: 'communication_blackout',
    name: 'Deep Space Communication Loss',
    description: 'High-gain antenna fails to deploy, losing Earth communication',
    severity: 'high',
    systems: ['Communications', 'Navigation'],
    timeline: 120,
    consequences: ['Loss of ground contact', 'Unable to receive commands', 'Navigation drift'],
    historicalExample: 'Galileo Spacecraft'
  }
]

const SYSTEM_STATUS: SystemStatus[] = [
  { id: 'power', name: 'Power Systems', status: 'nominal', value: 98, unit: '%', icon: <BatteryWarning className="w-4 h-4" /> },
  { id: 'propulsion', name: 'Propulsion', status: 'nominal', value: 100, unit: '%', icon: <Rocket className="w-4 h-4" /> },
  { id: 'life_support', name: 'Life Support', status: 'nominal', value: 95, unit: '%', icon: <Shield className="w-4 h-4" /> },
  { id: 'communications', name: 'Communications', status: 'nominal', value: 100, unit: '%', icon: <Radio className="w-4 h-4" /> },
  { id: 'navigation', name: 'Navigation', status: 'nominal', value: 99, unit: '%', icon: <Target className="w-4 h-4" /> },
  { id: 'thermal', name: 'Thermal Control', status: 'nominal', value: 97, unit: '%', icon: <Thermometer className="w-4 h-4" /> },
  { id: 'computers', name: 'Flight Computers', status: 'nominal', value: 100, unit: '%', icon: <Cpu className="w-4 h-4" /> },
  { id: 'fuel', name: 'Fuel Systems', status: 'nominal', value: 92, unit: '%', icon: <Fuel className="w-4 h-4" /> }
]

export default function MissionFailureSimulator() {
  const [selectedFailure, setSelectedFailure] = useState<MissionFailure | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [systemStatuses, setSystemStatuses] = useState(SYSTEM_STATUS)
  const [failureProgress, setFailureProgress] = useState(0)
  const [activeTab, setActiveTab] = useState('scenarios')
  const [simulationSpeed, setSimulationSpeed] = useState(1)
  const [showAnalysis, setShowAnalysis] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isSimulating && selectedFailure) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + simulationSpeed
          const progress = Math.min((newTime / selectedFailure.timeline) * 100, 100)
          setFailureProgress(progress)
          
          if (progress >= 100) {
            setIsSimulating(false)
            setShowAnalysis(true)
            simulateFailureEffects()
          }
          
          return newTime
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isSimulating, selectedFailure, simulationSpeed])

  const simulateFailureEffects = () => {
    if (!selectedFailure) return
    
    setSystemStatuses(prev => prev.map(system => {
      if (selectedFailure.systems.some(failedSystem => 
        system.name.toLowerCase().includes(failedSystem.toLowerCase())
      )) {
        return {
          ...system,
          status: selectedFailure.severity === 'critical' ? 'critical' : 'warning',
          value: Math.max(0, system.value - Math.random() * 50)
        }
      }
      return system
    }))
  }

  const resetSimulation = () => {
    setCurrentTime(0)
    setFailureProgress(0)
    setIsSimulating(false)
    setShowAnalysis(false)
    setSystemStatuses(SYSTEM_STATUS)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'nominal': return 'bg-green-500'
      case 'warning': return 'bg-yellow-500'
      case 'critical': return 'bg-red-500'
      case 'offline': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-orange-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Mission Failure Simulator
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from history's greatest space mission failures through interactive simulations
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="scenarios" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Scenarios
            </TabsTrigger>
            <TabsTrigger value="simulator" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Simulator
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Analysis
            </TabsTrigger>
            <TabsTrigger value="collaboration" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Collaborate
            </TabsTrigger>
          </TabsList>

          <TabsContent value="scenarios">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {MISSION_FAILURES.map((failure) => (
                <motion.div
                  key={failure.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  className="cursor-pointer"
                  onClick={() => setSelectedFailure(failure)}
                >
                  <Card className={`h-full transition-all ${selectedFailure?.id === failure.id ? 'border-primary' : ''}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{failure.name}</CardTitle>
                        <Badge className={`${getSeverityColor(failure.severity)} text-white`}>
                          {failure.severity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{failure.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">T+{failure.timeline}s</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Settings className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{failure.systems.join(', ')}</span>
                        </div>
                        {failure.historicalExample && (
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{failure.historicalExample}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="simulator">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Mission Control Panel */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Mission Control Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedFailure ? (
                    <div className="space-y-6">
                      {/* Mission Info */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{selectedFailure.name}</h3>
                          <p className="text-muted-foreground">{selectedFailure.description}</p>
                        </div>
                        <Badge className={`${getSeverityColor(selectedFailure.severity)} text-white`}>
                          {selectedFailure.severity}
                        </Badge>
                      </div>

                      {/* Timeline */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Mission Timeline</span>
                          <span className="text-sm text-muted-foreground">
                            T+{currentTime.toFixed(1)}s / T+{selectedFailure.timeline}s
                          </span>
                        </div>
                        <Progress value={failureProgress} className="h-2" />
                      </div>

                      {/* Controls */}
                      <div className="flex items-center gap-4">
                        <Button
                          onClick={() => setIsSimulating(!isSimulating)}
                          variant="default"
                          size="sm"
                        >
                          {isSimulating ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                          {isSimulating ? 'Pause' : 'Start'}
                        </Button>
                        <Button onClick={resetSimulation} variant="outline" size="sm">
                          <RotateCcw className="w-4 h-4" />
                          Reset
                        </Button>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">Speed:</span>
                          <Slider
                            value={[simulationSpeed]}
                            onValueChange={(value) => setSimulationSpeed(value[0])}
                            max={5}
                            min={0.5}
                            step={0.5}
                            className="w-20"
                          />
                          <span className="text-sm">{simulationSpeed}x</span>
                        </div>
                      </div>

                      {/* Failure Animation */}
                      <AnimatePresence>
                        {failureProgress > 50 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="bg-red-500/10 border border-red-500/20 rounded-lg p-4"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="w-5 h-5 text-red-500" />
                              <span className="font-semibold text-red-500">FAILURE DETECTED</span>
                            </div>
                            <p className="text-sm text-red-400">
                              {selectedFailure.name} in progress. Multiple systems affected.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Rocket className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Select a failure scenario to begin simulation</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* System Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="w-5 h-5" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {systemStatuses.map((system) => (
                      <motion.div
                        key={system.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(system.status)}`} />
                          {system.icon}
                          <span className="text-sm font-medium">{system.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {system.value.toFixed(0)}{system.unit}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis">
            <div className="space-y-6">
              {selectedFailure && showAnalysis ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Failure Analysis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Root Cause Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3">Failure Sequence</h4>
                          <div className="space-y-2">
                            {selectedFailure.consequences.map((consequence, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-500 rounded-full" />
                                <span className="text-sm">{consequence}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-3">Affected Systems</h4>
                          <div className="space-y-2">
                            {selectedFailure.systems.map((system, index) => (
                              <Badge key={index} variant="outline" className="mr-2">
                                {system}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Lessons Learned */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        Lessons Learned & Prevention
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Prevention Strategies</h4>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            <li>• Enhanced quality control and testing procedures</li>
                            <li>• Redundant backup systems for critical components</li>
                            <li>• Improved communication protocols between teams</li>
                            <li>• Regular system health monitoring and diagnostics</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Recovery Procedures</h4>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            <li>• Immediate system isolation and damage assessment</li>
                            <li>• Activation of backup systems and contingency plans</li>
                            <li>• Emergency communication with mission control</li>
                            <li>• Implementation of abort procedures if necessary</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <div className="text-center py-12">
                  <Eye className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Run a simulation to see detailed analysis</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="collaboration">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Team Problem Solving
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Collaborate with team members to solve complex mission failures
                    </p>
                    <div className="space-y-3">
                      <Button className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        Create Team Session
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <ChevronRight className="w-4 h-4 mr-2" />
                        Join Existing Session
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Decision Tree
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Navigate through critical decisions during mission failures
                    </p>
                    <div className="space-y-2">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium">Step 1: Assess Situation</p>
                        <p className="text-xs text-muted-foreground">Gather data on system failures</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium">Step 2: Prioritize Actions</p>
                        <p className="text-xs text-muted-foreground">Focus on life-critical systems</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <p className="text-sm font-medium">Step 3: Execute Plan</p>
                        <p className="text-xs text-muted-foreground">Implement recovery procedures</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}