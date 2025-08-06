"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronLeft, ChevronRight, Bookmark, Share2, ExternalLink, Calendar, Clock, Star, Rocket, Globe, ArrowRight, Timer, TrendingUp, MapPin, BookOpen, Users, Zap, Target, RefreshCw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"

interface Mission {
  id: string
  title: string
  description: string
  date: string
  status: "active" | "upcoming" | "completed"
  category: "mission" | "fact" | "milestone"
  image: string
  progress?: number
  details: {
    type: string
    duration?: string
    cost?: string
    agency: string
    significance: string
  }
  links?: {
    title: string
    url: string
  }[]
}

interface DailyMissionExplorerProps {
  className?: string
  autoRotate?: boolean
  onMissionSelect?: (mission: Mission) => void
  onBookmark?: (mission: Mission) => void
  onShare?: (mission: Mission) => void
}

const mockMissions: Mission[] = [
  {
    id: "1",
    title: "Chandrayaan-3 Lunar Landing Success",
    description: "India's third lunar exploration mission successfully landed on the Moon's south pole, making India the fourth country to achieve a soft lunar landing.",
    date: "August 23, 2023",
    status: "completed",
    category: "mission",
    image: "/api/placeholder/400/300",
    progress: 100,
    details: {
      type: "Lunar Mission",
      duration: "6 months",
      cost: "₹615 crores",
      agency: "ISRO",
      significance: "First successful landing on lunar south pole region"
    },
    links: [
      { title: "Mission Overview", url: "#" },
      { title: "Live Updates", url: "#" }
    ]
  },
  {
    id: "2",
    title: "Aditya-L1 Solar Observatory",
    description: "India's first space-based solar observatory mission to study the Sun's corona and solar wind patterns from the L1 Lagrange point.",
    date: "September 2, 2023",
    status: "active",
    category: "mission",
    image: "/api/placeholder/400/300",
    progress: 75,
    details: {
      type: "Solar Mission",
      duration: "5 years",
      cost: "₹378 crores",
      agency: "ISRO",
      significance: "First Indian mission to study solar corona"
    },
    links: [
      { title: "Mission Details", url: "#" },
      { title: "Scientific Objectives", url: "#" }
    ]
  },
  {
    id: "3",
    title: "Space Elevator Concept",
    description: "A theoretical structure that could transport materials from Earth to space using a cable anchored to the planet's surface and extending into space.",
    date: "Today",
    status: "upcoming",
    category: "fact",
    image: "/api/placeholder/400/300",
    details: {
      type: "Theoretical Concept",
      agency: "Global Research",
      significance: "Could revolutionize space transportation"
    },
    links: [
      { title: "Learn More", url: "#" },
      { title: "Scientific Papers", url: "#" }
    ]
  },
  {
    id: "4",
    title: "Gaganyaan Human Spaceflight",
    description: "India's first crewed space mission aims to send three astronauts to low Earth orbit for a 3-day mission, demonstrating human spaceflight capabilities.",
    date: "December 2025",
    status: "upcoming",
    category: "mission",
    image: "/api/placeholder/400/300",
    progress: 60,
    details: {
      type: "Human Spaceflight",
      duration: "3 days",
      cost: "₹10,000 crores",
      agency: "ISRO",
      significance: "India's first human spaceflight mission"
    },
    links: [
      { title: "Mission Timeline", url: "#" },
      { title: "Astronaut Training", url: "#" }
    ]
  },
  {
    id: "5",
    title: "Mars Polar Ice Discovery",
    description: "Recent findings suggest that Mars' polar ice caps contain enough water to cover the entire planet's surface with a layer 35 meters deep.",
    date: "Today",
    status: "completed",
    category: "fact",
    image: "/api/placeholder/400/300",
    details: {
      type: "Scientific Discovery",
      agency: "NASA/ESA",
      significance: "Crucial for future Mars colonization plans"
    },
    links: [
      { title: "Research Paper", url: "#" },
      { title: "Mars Exploration", url: "#" }
    ]
  }
]

export default function DailyMissionExplorer({ 
  className = "", 
  autoRotate = false, 
  onMissionSelect, 
  onBookmark, 
  onShare 
}: DailyMissionExplorerProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [isExpanded, setIsExpanded] = React.useState(false)
  const [bookmarkedMissions, setBookmarkedMissions] = React.useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = React.useState(false)

  const currentMission = mockMissions[currentIndex]

  // Auto-rotate functionality
  React.useEffect(() => {
    if (autoRotate && !isExpanded) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % mockMissions.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [autoRotate, isExpanded])

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => prevIndex === 0 ? mockMissions.length - 1 : prevIndex - 1)
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % mockMissions.length)
  }

  const handleBookmark = (mission: Mission) => {
    const newBookmarks = new Set(bookmarkedMissions)
    if (newBookmarks.has(mission.id)) {
      newBookmarks.delete(mission.id)
    } else {
      newBookmarks.add(mission.id)
    }
    setBookmarkedMissions(newBookmarks)
    onBookmark?.(mission)
  }

  const handleShare = (mission: Mission) => {
    if (navigator.share) {
      navigator.share({
        title: mission.title,
        text: mission.description,
        url: window.location.href
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${mission.title}\n${mission.description}\n${window.location.href}`)
    }
    onShare?.(mission)
  }

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const getStatusColor = (status: Mission['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'upcoming': return 'bg-blue-500'
      case 'completed': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getCategoryIcon = (category: Mission['category']) => {
    switch (category) {
      case 'mission': return <Rocket className="h-4 w-4" />
      case 'fact': return <Star className="h-4 w-4" />
      case 'milestone': return <Target className="h-4 w-4" />
      default: return <Star className="h-4 w-4" />
    }
  }

  return (
    <div className={`bg-background ${className}`}>
      <Card className="bg-card border-border shadow-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Daily Mission Explorer
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                disabled={isLoading}
                className="h-8 w-8 p-0 hover:bg-muted"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
              <Badge variant="secondary" className="text-xs">
                {currentIndex + 1} / {mockMissions.length}
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMission.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Main Content */}
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        {getCategoryIcon(currentMission.category)}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-lg text-foreground leading-tight">
                          {currentMission.title}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleBookmark(currentMission)}
                            className="h-8 w-8 p-0 hover:bg-muted"
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedMissions.has(currentMission.id) ? 'fill-current text-primary' : ''}`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleShare(currentMission)}
                            className="h-8 w-8 p-0 hover:bg-muted"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(currentMission.status)} mr-1`} />
                          {currentMission.status}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {currentMission.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {currentMission.date}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {currentMission.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar for Missions */}
                  {currentMission.progress !== undefined && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">Mission Progress</span>
                        <span className="text-xs font-medium text-foreground">{currentMission.progress}%</span>
                      </div>
                      <Progress value={currentMission.progress} className="h-2" />
                    </div>
                  )}

                  {/* Mission Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Type</span>
                      </div>
                      <p className="text-sm font-medium text-foreground">{currentMission.details.type}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Agency</span>
                      </div>
                      <p className="text-sm font-medium text-foreground">{currentMission.details.agency}</p>
                    </div>
                    {currentMission.details.duration && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Timer className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Duration</span>
                        </div>
                        <p className="text-sm font-medium text-foreground">{currentMission.details.duration}</p>
                      </div>
                    )}
                    {currentMission.details.cost && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Cost</span>
                        </div>
                        <p className="text-sm font-medium text-foreground">{currentMission.details.cost}</p>
                      </div>
                    )}
                  </div>

                  {/* Significance */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Significance</span>
                    </div>
                    <p className="text-sm text-foreground">{currentMission.details.significance}</p>
                  </div>

                  {/* Links */}
                  {currentMission.links && currentMission.links.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Learn More</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {currentMission.links.map((link, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="h-8 text-xs"
                            onClick={() => window.open(link.url, '_blank')}
                          >
                            {link.title}
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrevious}
                className="h-8 w-8 p-0 bg-background/80 hover:bg-background/90 backdrop-blur-sm"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNext}
                className="h-8 w-8 p-0 bg-background/80 hover:bg-background/90 backdrop-blur-sm"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="border-t border-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex space-x-1">
                  {mockMissions.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentIndex ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-xs text-muted-foreground">
                  {autoRotate ? 'Auto-rotating' : 'Manual navigation'}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMissionSelect?.(currentMission)}
                className="text-xs"
              >
                View Details
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}