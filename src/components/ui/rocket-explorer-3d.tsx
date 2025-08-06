"use client"

import { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Text, Html, useTexture, Box, Cylinder, Cone, Torus } from '@react-three/drei'
import { motion, AnimatePresence } from 'motion/react'
import { X, Info, Zap, Fuel, Satellite, Rocket, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import * as THREE from 'three'

// Component data for the PSLV rocket
const rocketComponents = {
  'payload-fairing': {
    id: 'payload-fairing',
    name: 'Payload Fairing',
    description: 'Protective aerodynamic shroud that houses the satellite payload during atmospheric flight',
    specifications: {
      'Diameter': '3.2 m',
      'Height': '8.0 m',
      'Material': 'Carbon fiber composite',
      'Weight': '1,200 kg'
    },
    function: 'Protects the satellite payload from aerodynamic loads and environmental conditions during launch',
    position: [0, 8, 0],
    color: '#E5E7EB'
  },
  'fourth-stage': {
    id: 'fourth-stage',
    name: 'Fourth Stage (PS4)',
    description: 'Upper stage powered by twin engines for precise orbital insertion',
    specifications: {
      'Propellant': 'MMH + MON3',
      'Thrust': '7.4 kN',
      'Burn Time': '400 seconds',
      'Weight': '2,500 kg'
    },
    function: 'Provides final velocity increment for satellite orbital insertion and attitude control',
    position: [0, 6, 0],
    color: '#FFD700'
  },
  'third-stage': {
    id: 'third-stage',
    name: 'Third Stage (PS3)',
    description: 'Solid propellant upper stage for high-altitude performance',
    specifications: {
      'Propellant': 'HTPB-based solid',
      'Thrust': '240 kN',
      'Burn Time': '112 seconds',
      'Weight': '7,600 kg'
    },
    function: 'Accelerates the payload to near-orbital velocity after second stage separation',
    position: [0, 4, 0],
    color: '#4F46E5'
  },
  'second-stage': {
    id: 'second-stage',
    name: 'Second Stage (PS2)',
    description: 'Liquid propellant stage with high specific impulse Vikas engine',
    specifications: {
      'Propellant': 'UH25 + N2O4',
      'Thrust': '799 kN',
      'Burn Time': '150 seconds',
      'Weight': '37,500 kg'
    },
    function: 'Continues acceleration after first stage burnout, operating in vacuum conditions',
    position: [0, 1, 0],
    color: '#2A2F42'
  },
  'first-stage': {
    id: 'first-stage',
    name: 'First Stage (PS1)',
    description: 'Solid rocket motor providing initial thrust for liftoff',
    specifications: {
      'Propellant': 'HTPB-based solid',
      'Thrust': '4,860 kN',
      'Burn Time': '105 seconds',
      'Weight': '138,000 kg'
    },
    function: 'Provides primary thrust for launch and initial atmospheric flight',
    position: [0, -2, 0],
    color: '#6B7280'
  },
  'boosters': {
    id: 'boosters',
    name: 'Strap-on Boosters',
    description: 'Six solid rocket boosters for additional thrust during liftoff',
    specifications: {
      'Number': '6 boosters',
      'Thrust': '502 kN each',
      'Burn Time': '70 seconds',
      'Weight': '9,500 kg each'
    },
    function: 'Augment first stage thrust during initial phase of flight',
    position: [0, -1, 0],
    color: '#DC2626'
  }
}

// 3D Rocket Component
function RocketModel({ selectedComponent, onComponentClick, animationState, exploded }) {
  const groupRef = useRef()
  const [hovered, setHovered] = useState(null)

  useFrame((state) => {
    if (groupRef.current && animationState === 'rotating') {
      groupRef.current.rotation.y += 0.01
    }
  })

  const explodeOffset = exploded ? 2 : 0

  return (
    <group ref={groupRef}>
      {/* Payload Fairing */}
      <mesh
        position={[0, 8 + explodeOffset * 4, 0]}
        onClick={() => onComponentClick('payload-fairing')}
        onPointerOver={() => setHovered('payload-fairing')}
        onPointerOut={() => setHovered(null)}
      >
        <coneGeometry args={[1.6, 3, 8]} />
        <meshStandardMaterial 
          color={selectedComponent === 'payload-fairing' ? '#FFD700' : '#E5E7EB'} 
          opacity={hovered === 'payload-fairing' ? 0.8 : 1}
          transparent
        />
      </mesh>

      {/* Fourth Stage */}
      <mesh
        position={[0, 6 + explodeOffset * 3, 0]}
        onClick={() => onComponentClick('fourth-stage')}
        onPointerOver={() => setHovered('fourth-stage')}
        onPointerOut={() => setHovered(null)}
      >
        <cylinderGeometry args={[1.6, 1.6, 1.5]} />
        <meshStandardMaterial 
          color={selectedComponent === 'fourth-stage' ? '#FFD700' : '#F3F4F6'} 
          opacity={hovered === 'fourth-stage' ? 0.8 : 1}
          transparent
        />
      </mesh>

      {/* Third Stage */}
      <mesh
        position={[0, 4 + explodeOffset * 2, 0]}
        onClick={() => onComponentClick('third-stage')}
        onPointerOver={() => setHovered('third-stage')}
        onPointerOut={() => setHovered(null)}
      >
        <cylinderGeometry args={[1.6, 1.6, 2.5]} />
        <meshStandardMaterial 
          color={selectedComponent === 'third-stage' ? '#FFD700' : '#4F46E5'} 
          opacity={hovered === 'third-stage' ? 0.8 : 1}
          transparent
        />
      </mesh>

      {/* Second Stage */}
      <mesh
        position={[0, 1 + explodeOffset, 0]}
        onClick={() => onComponentClick('second-stage')}
        onPointerOver={() => setHovered('second-stage')}
        onPointerOut={() => setHovered(null)}
      >
        <cylinderGeometry args={[1.6, 1.6, 4]} />
        <meshStandardMaterial 
          color={selectedComponent === 'second-stage' ? '#FFD700' : '#2A2F42'} 
          opacity={hovered === 'second-stage' ? 0.8 : 1}
          transparent
        />
      </mesh>

      {/* First Stage */}
      <mesh
        position={[0, -2 - explodeOffset, 0]}
        onClick={() => onComponentClick('first-stage')}
        onPointerOver={() => setHovered('first-stage')}
        onPointerOut={() => setHovered(null)}
      >
        <cylinderGeometry args={[1.6, 1.6, 6]} />
        <meshStandardMaterial 
          color={selectedComponent === 'first-stage' ? '#FFD700' : '#6B7280'} 
          opacity={hovered === 'first-stage' ? 0.8 : 1}
          transparent
        />
      </mesh>

      {/* Strap-on Boosters */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI * 2) / 6
        const x = Math.cos(angle) * 3
        const z = Math.sin(angle) * 3
        return (
          <mesh
            key={i}
            position={[x, -1 - explodeOffset * 2, z]}
            onClick={() => onComponentClick('boosters')}
            onPointerOver={() => setHovered('boosters')}
            onPointerOut={() => setHovered(null)}
          >
            <cylinderGeometry args={[0.6, 0.6, 5]} />
            <meshStandardMaterial 
              color={selectedComponent === 'boosters' ? '#FFD700' : '#DC2626'} 
              opacity={hovered === 'boosters' ? 0.8 : 1}
              transparent
            />
          </mesh>
        )
      })}

      {/* Hotspot indicators */}
      {Object.entries(rocketComponents).map(([id, component]) => (
        <Html key={id} position={component.position}>
          <div 
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-200 ${
              selectedComponent === id 
                ? 'bg-stellar-gold ring-2 ring-stellar-gold ring-opacity-50' 
                : 'bg-space-white bg-opacity-50 hover:bg-stellar-gold'
            }`}
            onClick={() => onComponentClick(id)}
          />
        </Html>
      ))}
    </group>
  )
}

// Stars background
function StarField() {
  const points = useRef()
  
  useFrame((state) => {
    if (points.current) {
      points.current.rotation.x = state.clock.elapsedTime * 0.0002
      points.current.rotation.y = state.clock.elapsedTime * 0.0001
    }
  })

  const starsGeometry = new THREE.BufferGeometry()
  const starsMaterial = new THREE.PointsMaterial({ 
    color: 0xFFFFFF, 
    size: 0.5,
    transparent: true,
    opacity: 0.8
  })

  const starsVertices = []
  for (let i = 0; i < 10000; i++) {
    const x = (Math.random() - 0.5) * 2000
    const y = (Math.random() - 0.5) * 2000
    const z = (Math.random() - 0.5) * 2000
    starsVertices.push(x, y, z)
  }

  starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3))

  return (
    <points ref={points} geometry={starsGeometry} material={starsMaterial} />
  )
}

// Scene setup
function Scene({ selectedComponent, onComponentClick, animationState, exploded }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FFD700" />
      <StarField />
      <RocketModel 
        selectedComponent={selectedComponent} 
        onComponentClick={onComponentClick}
        animationState={animationState}
        exploded={exploded}
      />
    </>
  )
}

// Loading component
function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + 10
      })
    }, 200)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute inset-0 bg-background flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <Rocket className="w-16 h-16 text-stellar-gold animate-pulse" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-foreground">Loading 3D Rocket Explorer</h3>
          <p className="text-muted-foreground">Preparing launch sequence...</p>
        </div>
        <div className="w-80 space-y-2">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground">{progress}% Complete</p>
        </div>
      </div>
    </div>
  )
}

// Info panel component
function InfoPanel({ component, onClose }) {
  if (!component) return null

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="absolute top-0 right-0 w-96 h-full bg-card border-l border-border overflow-y-auto"
    >
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">{component.name}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-foreground mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {component.description}
            </p>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-2">Function</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {component.function}
            </p>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-3">Specifications</h3>
            <div className="space-y-2">
              {Object.entries(component.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-1 border-b border-border">
                  <span className="text-sm text-muted-foreground">{key}</span>
                  <span className="text-sm font-medium text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <Badge variant="secondary" className="mb-2">
              <Info className="w-3 h-3 mr-1" />
              Technical Details
            </Badge>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-muted-foreground">Stage:</span>
                <span className="ml-2 text-foreground">{component.id.replace('-', ' ')}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Material:</span>
                <span className="ml-2 text-foreground">Advanced</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Control panel component  
function ControlPanel({ animationState, onAnimationChange, exploded, onExplodedChange }) {
  return (
    <div className="absolute bottom-6 left-6 right-6 flex justify-center">
      <Card className="bg-card/90 backdrop-blur-sm border-border">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant={animationState === 'paused' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onAnimationChange('paused')}
              >
                {animationState === 'paused' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                variant={animationState === 'rotating' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onAnimationChange('rotating')}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="h-6 w-px bg-border" />
            
            <Button
              variant={exploded ? 'default' : 'outline'}
              size="sm"
              onClick={() => onExplodedChange(!exploded)}
            >
              {exploded ? 'Assemble' : 'Explode'}
            </Button>
            
            <div className="h-6 w-px bg-border" />
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Click components to explore</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function RocketExplorer3D() {
  const [selectedComponent, setSelectedComponent] = useState(null)
  const [animationState, setAnimationState] = useState('rotating')
  const [exploded, setExploded] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleComponentClick = (componentId) => {
    setSelectedComponent(componentId)
  }

  const handleClosePanel = () => {
    setSelectedComponent(null)
  }

  if (isLoading) {
    return (
      <div className="relative w-full h-screen bg-background">
        <LoadingScreen />
      </div>
    )
  }

  return (
    <div className="relative w-full h-screen bg-background overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 20], fov: 60 }}
        style={{ background: 'linear-gradient(to bottom, #0B1426, #1e293b)' }}
      >
        <Suspense fallback={null}>
          <Scene 
            selectedComponent={selectedComponent}
            onComponentClick={handleComponentClick}
            animationState={animationState}
            exploded={exploded}
          />
          <OrbitControls 
            enableDamping 
            dampingFactor={0.05}
            minDistance={10}
            maxDistance={50}
            enablePan={false}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-none">
        <div className="space-y-2 pointer-events-auto">
          <h1 className="text-3xl font-bold text-foreground">PSLV Rocket Explorer</h1>
          <p className="text-muted-foreground">Interactive 3D model of India's Polar Satellite Launch Vehicle</p>
        </div>
        
        <div className="flex items-center space-x-2 pointer-events-auto">
          <Badge variant="secondary">
            <Satellite className="w-3 h-3 mr-1" />
            Interactive 3D Model
          </Badge>
          <Badge variant="outline">
            <Zap className="w-3 h-3 mr-1" />
            Real-time Rendering
          </Badge>
        </div>
      </div>

      {/* Control Panel */}
      <ControlPanel 
        animationState={animationState}
        onAnimationChange={setAnimationState}
        exploded={exploded}
        onExplodedChange={setExploded}
      />

      {/* Info Panel */}
      <AnimatePresence>
        {selectedComponent && (
          <InfoPanel 
            component={rocketComponents[selectedComponent]}
            onClose={handleClosePanel}
          />
        )}
      </AnimatePresence>
    </div>
  )
}