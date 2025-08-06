"use client"

import { useState, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { 
  Rocket, 
  Satellite, 
  Target, 
  Fuel, 
  Zap, 
  Shield, 
  Radio, 
  Camera, 
  Battery, 
  Cpu, 
  Play, 
  Pause, 
  RotateCcw, 
  Award, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Gauge,
  Timer,
  DollarSign,
  Wrench,
  Settings,
  Mountain,
  Globe,
  Star,
  Trophy,
  Layers,
  MonitorSpeaker,
  Compass,
  Thermometer
} from "lucide-react"

interface Component {
  id: string
  name: string
  type: 'propulsion' | 'payload' | 'structure' | 'power' | 'navigation'
  icon: React.ReactNode
  cost: number
  weight: number
  reliability: number
  description: string
  specifications: Record<string, string>
  constraints: string[]
}

interface Mission {
  id: string
  name: string
  type: 'satellite' | 'planetary' | 'lunar' | 'interplanetary'
  description: string
  requirements: {
    minReliability: number
    maxWeight: number
    maxBudget: number
    requiredTypes: string[]
  }
  successFactors: Record<string, number>
}

interface DroppedComponent {
  component: Component
  position: { x: number; y: number }
  id: string
}

interface SimulationResult {
  success: boolean
  score: number
  efficiency: number
  issues: string[]
  recommendations: string[]
}

const COMPONENTS: Component[] = [
  {
    id: 'solid-motor',
    name: 'Solid Fuel Motor',
    type: 'propulsion',
    icon: <Rocket className="w-6 h-6" />,
    cost: 50000,
    weight: 500,
    reliability: 85,
    description: 'Reliable solid fuel propulsion system',
    specifications: { thrust: '1000 kN', burnTime: '120s', efficiency: '85%' },
    constraints: ['Single use', 'Fixed burn time']
  },
  {
    id: 'liquid-engine',
    name: 'Liquid Engine',
    type: 'propulsion',
    icon: <Fuel className="w-6 h-6" />,
    cost: 80000,
    weight: 800,
    reliability: 78,
    description: 'High-performance liquid fuel engine',
    specifications: { thrust: '1500 kN', burnTime: '300s', efficiency: '92%' },
    constraints: ['Complex fuel system', 'Requires cooling']
  },
  {
    id: 'comsat',
    name: 'Communication Satellite',
    type: 'payload',
    icon: <Satellite className="w-6 h-6" />,
    cost: 120000,
    weight: 300,
    reliability: 90,
    description: 'Advanced communication satellite payload',
    specifications: { coverage: 'Regional', bandwidth: '10 Gbps', lifespan: '15 years' },
    constraints: ['Requires stable orbit', 'Solar panel dependency']
  },
  {
    id: 'earth-obs',
    name: 'Earth Observation',
    type: 'payload',
    icon: <Camera className="w-6 h-6" />,
    cost: 90000,
    weight: 250,
    reliability: 88,
    description: 'High-resolution Earth observation system',
    specifications: { resolution: '0.5m', spectral: '12 bands', swath: '20km' },
    constraints: ['Weather dependent', 'Limited battery life']
  },
  {
    id: 'main-structure',
    name: 'Main Structure',
    type: 'structure',
    icon: <Layers className="w-6 h-6" />,
    cost: 30000,
    weight: 400,
    reliability: 95,
    description: 'Primary structural framework',
    specifications: { material: 'Carbon fiber', strength: 'High', durability: 'Excellent' },
    constraints: ['Fixed dimensions', 'Temperature limits']
  },
  {
    id: 'solar-panels',
    name: 'Solar Panels',
    type: 'power',
    icon: <Zap className="w-6 h-6" />,
    cost: 40000,
    weight: 150,
    reliability: 92,
    description: 'High-efficiency solar power system',
    specifications: { power: '2 kW', efficiency: '22%', area: '8 m²' },
    constraints: ['Sun exposure required', 'Degradation over time']
  },
  {
    id: 'battery-pack',
    name: 'Battery Pack',
    type: 'power',
    icon: <Battery className="w-6 h-6" />,
    cost: 25000,
    weight: 80,
    reliability: 88,
    description: 'Lithium-ion battery system',
    specifications: { capacity: '100 kWh', cycles: '5000', voltage: '48V' },
    constraints: ['Limited lifespan', 'Temperature sensitive']
  },
  {
    id: 'guidance-system',
    name: 'Guidance System',
    type: 'navigation',
    icon: <Compass className="w-6 h-6" />,
    cost: 60000,
    weight: 100,
    reliability: 94,
    description: 'Precision navigation and control',
    specifications: { accuracy: '1m', update: '100Hz', sensors: 'GPS + INS' },
    constraints: ['Signal dependency', 'Calibration required']
  },
  {
    id: 'thermal-shield',
    name: 'Thermal Shield',
    type: 'structure',
    icon: <Shield className="w-6 h-6" />,
    cost: 35000,
    weight: 120,
    reliability: 89,
    description: 'Advanced thermal protection system',
    specifications: { maxTemp: '2000°C', material: 'Ceramic', thickness: '5cm' },
    constraints: ['Weight penalty', 'Limited reusability']
  }
]

const MISSIONS: Mission[] = [
  {
    id: 'geosat',
    name: 'Geostationary Satellite',
    type: 'satellite',
    description: 'Deploy a communication satellite to geostationary orbit',
    requirements: {
      minReliability: 85,
      maxWeight: 2000,
      maxBudget: 300000,
      requiredTypes: ['propulsion', 'payload', 'structure', 'power']
    },
    successFactors: {
      propulsion: 0.3,
      payload: 0.25,
      structure: 0.2,
      power: 0.15,
      navigation: 0.1
    }
  },
  {
    id: 'mars-probe',
    name: 'Mars Exploration',
    type: 'planetary',
    description: 'Send a probe to explore the Martian surface',
    requirements: {
      minReliability: 90,
      maxWeight: 1500,
      maxBudget: 500000,
      requiredTypes: ['propulsion', 'payload', 'structure', 'power', 'navigation']
    },
    successFactors: {
      propulsion: 0.25,
      payload: 0.2,
      structure: 0.25,
      power: 0.15,
      navigation: 0.15
    }
  },
  {
    id: 'lunar-mission',
    name: 'Lunar Landing',
    type: 'lunar',
    description: 'Soft landing mission to the Moon',
    requirements: {
      minReliability: 88,
      maxWeight: 1800,
      maxBudget: 400000,
      requiredTypes: ['propulsion', 'payload', 'structure', 'navigation']
    },
    successFactors: {
      propulsion: 0.35,
      payload: 0.2,
      structure: 0.25,
      power: 0.1,
      navigation: 0.1
    }
  }
]

export default function MissionBuilderSimulator() {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [droppedComponents, setDroppedComponents] = useState<DroppedComponent[]>([])
  const [draggedComponent, setDraggedComponent] = useState<Component | null>(null)
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)
  const [activeTab, setActiveTab] = useState('components')
  const dropZoneRef = useRef<HTMLDivElement>(null)

  const handleDragStart = (component: Component) => {
    setDraggedComponent(component)
  }

  const handleDragEnd = () => {
    setDraggedComponent(null)
  }

  const handleDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    if (!draggedComponent || !dropZoneRef.current) return

    const rect = dropZoneRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const newComponent: DroppedComponent = {
      component: draggedComponent,
      position: { x, y },
      id: `${draggedComponent.id}-${Date.now()}`
    }

    setDroppedComponents(prev => [...prev, newComponent])
    setDraggedComponent(null)
  }, [draggedComponent])

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  const removeComponent = (id: string) => {
    setDroppedComponents(prev => prev.filter(comp => comp.id !== id))
  }

  const calculateMissionStats = () => {
    if (!selectedMission) return null

    const totalCost = droppedComponents.reduce((sum, comp) => sum + comp.component.cost, 0)
    const totalWeight = droppedComponents.reduce((sum, comp) => sum + comp.component.weight, 0)
    const avgReliability = droppedComponents.length > 0 
      ? droppedComponents.reduce((sum, comp) => sum + comp.component.reliability, 0) / droppedComponents.length
      : 0

    const typesCovered = new Set(droppedComponents.map(comp => comp.component.type))
    const requiredTypes = new Set(selectedMission.requirements.requiredTypes)
    const missingTypes = [...requiredTypes].filter(type => !typesCovered.has(type))

    return {
      totalCost,
      totalWeight,
      avgReliability,
      missingTypes,
      budgetUsed: (totalCost / selectedMission.requirements.maxBudget) * 100,
      weightUsed: (totalWeight / selectedMission.requirements.maxWeight) * 100,
      reliabilityMet: avgReliability >= selectedMission.requirements.minReliability
    }
  }

  const runSimulation = async () => {
    if (!selectedMission) return

    setIsSimulating(true)
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000))

    const stats = calculateMissionStats()
    if (!stats) {
      setIsSimulating(false)
      return
    }

    const issues: string[] = []
    const recommendations: string[] = []

    if (stats.totalCost > selectedMission.requirements.maxBudget) {
      issues.push('Budget exceeded')
      recommendations.push('Consider using less expensive components')
    }

    if (stats.totalWeight > selectedMission.requirements.maxWeight) {
      issues.push('Weight limit exceeded')
      recommendations.push('Use lighter components or remove non-essential items')
    }

    if (!stats.reliabilityMet) {
      issues.push('Reliability below minimum requirement')
      recommendations.push('Add redundant systems or higher reliability components')
    }

    if (stats.missingTypes.length > 0) {
      issues.push(`Missing required components: ${stats.missingTypes.join(', ')}`)
      recommendations.push('Add all required component types')
    }

    const baseScore = stats.reliabilityMet && stats.missingTypes.length === 0 ? 70 : 30
    const budgetPenalty = Math.max(0, (stats.budgetUsed - 100) * 0.2)
    const weightPenalty = Math.max(0, (stats.weightUsed - 100) * 0.3)
    const reliabilityBonus = Math.max(0, (stats.avgReliability - selectedMission.requirements.minReliability) * 0.5)

    const finalScore = Math.max(0, Math.min(100, baseScore - budgetPenalty - weightPenalty + reliabilityBonus))
    const efficiency = Math.max(0, Math.min(100, 100 - (stats.budgetUsed + stats.weightUsed) / 2))

    setSimulationResult({
      success: issues.length === 0,
      score: Math.round(finalScore),
      efficiency: Math.round(efficiency),
      issues,
      recommendations
    })

    setIsSimulating(false)
  }

  const resetMission = () => {
    setDroppedComponents([])
    setSimulationResult(null)
    setSelectedMission(null)
  }

  const stats = calculateMissionStats()

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Mission Builder Simulator</h1>
          <p className="text-muted-foreground text-lg">
            Design and simulate your own space missions with real-world constraints
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Component Palette */}
          <Card className="lg:col-span-1 bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Components
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="components">Parts</TabsTrigger>
                  <TabsTrigger value="missions">Missions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="components" className="space-y-3 mt-4">
                  {COMPONENTS.map(component => (
                    <motion.div
                      key={component.id}
                      draggable
                      onDragStart={() => handleDragStart(component)}
                      onDragEnd={handleDragEnd}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-3 border border-border rounded-lg cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors bg-muted/50"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {component.icon}
                        <span className="font-medium text-sm">{component.name}</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>Cost: ${component.cost.toLocaleString()}</div>
                        <div>Weight: {component.weight}kg</div>
                        <div>Reliability: {component.reliability}%</div>
                        <Badge variant="secondary" className="text-xs">
                          {component.type}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </TabsContent>

                <TabsContent value="missions" className="space-y-3 mt-4">
                  {MISSIONS.map(mission => (
                    <motion.div
                      key={mission.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedMission?.id === mission.id 
                          ? 'border-primary bg-primary/10' 
                          : 'border-border hover:border-primary/50 bg-muted/50'
                      }`}
                      onClick={() => setSelectedMission(mission)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4" />
                        <span className="font-medium text-sm">{mission.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {mission.description}
                      </p>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>Budget: ${mission.requirements.maxBudget.toLocaleString()}</div>
                        <div>Max Weight: {mission.requirements.maxWeight}kg</div>
                        <div>Min Reliability: {mission.requirements.minReliability}%</div>
                      </div>
                    </motion.div>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Main Assembly Area */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Assembly Workspace
              </CardTitle>
              {selectedMission && (
                <CardDescription>
                  Building: {selectedMission.name}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {!selectedMission ? (
                <div className="h-96 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
                  <div className="text-center">
                    <Rocket className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">Select a mission to start building</p>
                  </div>
                </div>
              ) : (
                <div
                  ref={dropZoneRef}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  className="relative h-96 border-2 border-dashed border-border rounded-lg overflow-hidden bg-muted/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-background/50 to-muted/50" />
                  
                  {droppedComponents.map(dropped => (
                    <motion.div
                      key={dropped.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      style={{
                        position: 'absolute',
                        left: dropped.position.x - 40,
                        top: dropped.position.y - 40,
                      }}
                      className="w-20 h-20 bg-card border border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
                      onClick={() => removeComponent(dropped.id)}
                    >
                      {dropped.component.icon}
                      <span className="text-xs mt-1 text-center truncate px-1">
                        {dropped.component.name}
                      </span>
                    </motion.div>
                  ))}

                  {droppedComponents.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          initial={{ y: 0 }}
                          animate={{ y: [-5, 5] }}
                          transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
                        >
                          <Layers className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                        </motion.div>
                        <p className="text-muted-foreground">Drag components here to build your mission</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {selectedMission && (
                <div className="mt-6 flex gap-2">
                  <Button 
                    onClick={runSimulation}
                    disabled={isSimulating || droppedComponents.length === 0}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {isSimulating ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Gauge className="w-4 h-4" />
                        </motion.div>
                        Simulating...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Run Simulation
                      </>
                    )}
                  </Button>
                  <Button onClick={resetMission} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Status Panel */}
          <Card className="lg:col-span-1 bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MonitorSpeaker className="w-5 h-5" />
                Mission Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!selectedMission ? (
                <p className="text-muted-foreground text-sm">No mission selected</p>
              ) : !stats ? (
                <p className="text-muted-foreground text-sm">Add components to see stats</p>
              ) : (
                <>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Budget</span>
                        <span className={stats.budgetUsed > 100 ? 'text-destructive' : 'text-foreground'}>
                          ${stats.totalCost.toLocaleString()}
                        </span>
                      </div>
                      <Progress 
                        value={stats.budgetUsed} 
                        className="h-2"
                        color={stats.budgetUsed > 100 ? 'destructive' : 'primary'}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        {stats.budgetUsed.toFixed(1)}% of ${selectedMission.requirements.maxBudget.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Weight</span>
                        <span className={stats.weightUsed > 100 ? 'text-destructive' : 'text-foreground'}>
                          {stats.totalWeight}kg
                        </span>
                      </div>
                      <Progress 
                        value={stats.weightUsed} 
                        className="h-2"
                        color={stats.weightUsed > 100 ? 'destructive' : 'primary'}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        {stats.weightUsed.toFixed(1)}% of {selectedMission.requirements.maxWeight}kg
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Reliability</span>
                        <span className={stats.reliabilityMet ? 'text-accent' : 'text-destructive'}>
                          {stats.avgReliability.toFixed(1)}%
                        </span>
                      </div>
                      <Progress 
                        value={stats.avgReliability} 
                        className="h-2"
                        color={stats.reliabilityMet ? 'primary' : 'destructive'}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Min required: {selectedMission.requirements.minReliability}%
                      </p>
                    </div>
                  </div>

                  {stats.missingTypes.length > 0 && (
                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                        <span className="text-sm font-medium">Missing Components</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {stats.missingTypes.map(type => (
                          <Badge key={type} variant="destructive" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    Components: {droppedComponents.length}
                  </div>
                </>
              )}

              <AnimatePresence>
                {simulationResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="border-t border-border pt-4">
                      <h3 className="font-medium mb-3 flex items-center gap-2">
                        <Trophy className="w-4 h-4" />
                        Simulation Results
                      </h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          {simulationResult.success ? (
                            <CheckCircle className="w-4 h-4 text-accent" />
                          ) : (
                            <XCircle className="w-4 h-4 text-destructive" />
                          )}
                          <span className="text-sm font-medium">
                            {simulationResult.success ? 'Mission Success!' : 'Mission Failed'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Score:</span>
                            <div className="font-medium">{simulationResult.score}/100</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Efficiency:</span>
                            <div className="font-medium">{simulationResult.efficiency}%</div>
                          </div>
                        </div>

                        {simulationResult.issues.length > 0 && (
                          <div className="p-2 bg-destructive/10 border border-destructive/20 rounded">
                            <div className="text-xs font-medium mb-1">Issues:</div>
                            <ul className="text-xs space-y-1">
                              {simulationResult.issues.map((issue, i) => (
                                <li key={i} className="flex items-start gap-1">
                                  <span className="text-destructive">•</span>
                                  {issue}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {simulationResult.recommendations.length > 0 && (
                          <div className="p-2 bg-accent/10 border border-accent/20 rounded">
                            <div className="text-xs font-medium mb-1">Recommendations:</div>
                            <ul className="text-xs space-y-1">
                              {simulationResult.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-1">
                                  <span className="text-accent">•</span>
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}