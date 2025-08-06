"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Rocket, Satellite, Globe, Zap, Play, Pause, Volume2, Calendar, Target, Trophy, ChevronLeft, ChevronRight } from 'lucide-react'

interface Mission {
  id: string
  name: string
  date: string
  description: string
  achievements: string[]
  specifications: string[]
  status: 'completed' | 'ongoing' | 'upcoming'
  icon: React.ReactNode
  image: string
  year: number
  category: string
  facts: string[]
}

const missions: Mission[] = [
  {
    id: 'aryabhata',
    name: 'Aryabhata',
    date: 'April 19, 1975',
    description: 'India\'s first satellite, marking the beginning of the space age for the country.',
    achievements: [
      'First Indian satellite launched',
      'Demonstrated India\'s space capability',
      'X-ray astronomy and solar physics research'
    ],
    specifications: [
      'Weight: 358 kg',
      'Launch Vehicle: Kosmos-3M',
      'Orbit: 563 km × 619 km',
      'Mission Duration: 5 days'
    ],
    status: 'completed',
    icon: <Satellite className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 1975,
    category: 'Earth Observation',
    facts: [
      'Named after the ancient Indian mathematician',
      'Launched from Kapustin Yar, Russia',
      'First step towards space self-reliance'
    ]
  },
  {
    id: 'slv3',
    name: 'SLV-3',
    date: 'July 18, 1980',
    description: 'India\'s first indigenous satellite launch vehicle, achieving orbital capability.',
    achievements: [
      'First successful indigenous launch',
      'Placed Rohini satellite in orbit',
      'Established India as launch-capable nation'
    ],
    specifications: [
      'Height: 23 meters',
      'Weight: 17 tonnes',
      'Payload capacity: 40 kg to LEO',
      'Mission: Success'
    ],
    status: 'completed',
    icon: <Rocket className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 1980,
    category: 'Launch Vehicle',
    facts: [
      'Developed under Dr. APJ Abdul Kalam',
      'Four-stage solid propellant rocket',
      'Foundation for future launch vehicles'
    ]
  },
  {
    id: 'insat1a',
    name: 'INSAT-1A',
    date: 'April 10, 1982',
    description: 'First operational multi-purpose satellite for telecommunications and meteorology.',
    achievements: [
      'Telecommunications revolution',
      'Weather monitoring capability',
      'National TV broadcasting'
    ],
    specifications: [
      'Weight: 1,152 kg',
      'Geostationary orbit',
      'C-band and S-band transponders',
      'Solar panel power: 600W'
    ],
    status: 'completed',
    icon: <Globe className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 1982,
    category: 'Communication',
    facts: [
      'Revolutionized Indian telecommunications',
      'Enabled nationwide TV broadcasting',
      'Multi-purpose satellite system'
    ]
  },
  {
    id: 'chandrayaan1',
    name: 'Chandrayaan-1',
    date: 'October 22, 2008',
    description: 'India\'s first lunar probe, discovering water molecules on the Moon.',
    achievements: [
      'Confirmed water on Moon',
      'Comprehensive lunar mapping',
      'International collaboration success'
    ],
    specifications: [
      'Weight: 1,380 kg',
      'Launch Vehicle: PSLV-C11',
      'Orbit: 100 km lunar orbit',
      'Mission Duration: 312 days'
    ],
    status: 'completed',
    icon: <Target className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 2008,
    category: 'Lunar Exploration',
    facts: [
      'Discovered water molecules on Moon',
      '11 scientific instruments onboard',
      'Cost-effective lunar mission'
    ]
  },
  {
    id: 'mangalyaan',
    name: 'Mars Orbiter Mission',
    date: 'November 5, 2013',
    description: 'India\'s first interplanetary mission, successfully reaching Mars orbit.',
    achievements: [
      'First Mars mission success on debut',
      'Most cost-effective Mars mission',
      'Methane detection in Martian atmosphere'
    ],
    specifications: [
      'Weight: 1,350 kg',
      'Launch Vehicle: PSLV-C25',
      'Journey time: 298 days',
      'Mission cost: ₹450 crores'
    ],
    status: 'completed',
    icon: <Zap className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 2013,
    category: 'Interplanetary',
    facts: [
      'Cheaper than Hollywood movie Gravity',
      'First Asian country to reach Mars',
      'Technology demonstrator mission'
    ]
  },
  {
    id: 'chandrayaan2',
    name: 'Chandrayaan-2',
    date: 'July 22, 2019',
    description: 'Advanced lunar mission with orbiter, lander, and rover components.',
    achievements: [
      'Orbiter functioning successfully',
      'High-resolution lunar mapping',
      'Advanced scientific instruments'
    ],
    specifications: [
      'Weight: 3,877 kg',
      'Launch Vehicle: GSLV Mk III',
      'Components: Orbiter, Lander, Rover',
      'Mission Duration: 1 year (orbiter)'
    ],
    status: 'ongoing',
    icon: <Satellite className="w-5 h-5" />,
    image: '/api/placeholder/400/300',
    year: 2019,
    category: 'Lunar Exploration',
    facts: [
      'Most complex mission attempted',
      'Soft landing attempt on lunar south pole',
      'Orbiter continues operations'
    ]
  }
]

export default function MissionTimelineSlider() {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [isPlaying, setIsPlaying] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  
  const timelineRef = useRef<HTMLDivElement>(null)
  const dragX = useMotionValue(0)
  const dragProgress = useTransform(dragX, [-1000, 0], [0, 100])

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (!timelineRef.current) return
    
    const containerWidth = timelineRef.current.scrollWidth - timelineRef.current.clientWidth
    const newScrollLeft = Math.max(0, Math.min(containerWidth, -info.offset.x))
    
    timelineRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    })
  }

  const scrollTimeline = (direction: 'left' | 'right') => {
    if (!timelineRef.current) return
    
    const scrollAmount = 300
    const newScrollLeft = direction === 'left' 
      ? timelineRef.current.scrollLeft - scrollAmount
      : timelineRef.current.scrollLeft + scrollAmount
    
    timelineRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth'
    })
  }

  const toggleAudio = (missionId: string) => {
    if (isPlaying === missionId) {
      setIsPlaying(null)
    } else {
      setIsPlaying(missionId)
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-background relative min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            ISRO Mission Timeline
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Explore the journey of India's space exploration through decades of innovation and achievement
          </motion.p>
        </div>

        {/* Timeline Navigation Controls */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => scrollTimeline('left')}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => scrollTimeline('right')}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Interactive Timeline */}
        <div className="relative mb-16 bg-card rounded-lg p-6 border border-secondary">
          <div 
            ref={timelineRef}
            className="overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <motion.div 
              className="flex items-center min-w-max pb-4"
              drag="x"
              dragConstraints={{ left: -1000, right: 0 }}
              style={{ x: dragX }}
              onDragEnd={handleDragEnd}
            >
              {missions.map((mission, index) => (
                <div key={mission.id} className="flex items-center">
                  <motion.div
                    className="relative group cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedMission(mission)}
                  >
                    <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                      mission.status === 'completed' 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : mission.status === 'ongoing'
                        ? 'bg-accent border-accent text-accent-foreground'
                        : 'bg-muted border-muted-foreground text-muted-foreground'
                    }`}>
                      {mission.icon}
                    </div>
                    
                    {/* Mission tooltip */}
                    <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-card border border-secondary rounded-lg p-3 min-w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                      <p className="font-semibold text-sm text-foreground">{mission.name}</p>
                      <p className="text-xs text-muted-foreground">{mission.date}</p>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {mission.category}
                      </Badge>
                    </div>
                  </motion.div>
                  
                  {/* Connecting line */}
                  {index < missions.length - 1 && (
                    <div className="w-32 h-0.5 bg-secondary mx-4" />
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mission Detail Panel */}
        {selectedMission && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
          >
            <Card className="lg:col-span-2 bg-card border-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                      selectedMission.status === 'completed' 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : selectedMission.status === 'ongoing'
                        ? 'bg-accent border-accent text-accent-foreground'
                        : 'bg-muted border-muted-foreground text-muted-foreground'
                    }`}>
                      {selectedMission.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{selectedMission.name}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{selectedMission.date}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={selectedMission.status === 'completed' ? 'default' : 'secondary'}>
                    {selectedMission.status}
                  </Badge>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {selectedMission.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-primary" />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {selectedMission.achievements.map((achievement, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Specifications
                    </h4>
                    <ul className="space-y-2">
                      {selectedMission.specifications.map((spec, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-secondary">
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                  <img 
                    src={selectedMission.image} 
                    alt={selectedMission.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                
                {/* Audio Controls */}
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleAudio(selectedMission.id)}
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {isPlaying === selectedMission.id ? (
                        <Pause className="w-4 h-4 mr-2" />
                      ) : (
                        <Play className="w-4 h-4 mr-2" />
                      )}
                      Voice-over
                    </Button>
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{formatTime(currentTime)}</span>
                    <div className="flex-1 bg-secondary rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Interesting Facts</h4>
                  <ul className="space-y-2">
                    {selectedMission.facts.map((fact, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
        
        {/* Mission Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card border-secondary">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {missions.filter(m => m.status === 'completed').length}
              </div>
              <p className="text-muted-foreground">Completed Missions</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card border-secondary">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {missions.filter(m => m.status === 'ongoing').length}
              </div>
              <p className="text-muted-foreground">Ongoing Missions</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card border-secondary">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {new Date().getFullYear() - 1975}
              </div>
              <p className="text-muted-foreground">Years in Space</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}