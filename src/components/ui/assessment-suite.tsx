"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from "motion/react"
import { 
  Timer, 
  CheckCircle, 
  XCircle, 
  RotateCw, 
  Target, 
  TrendingUp, 
  Trophy, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Zap, 
  BarChart3, 
  Star, 
  PlayCircle, 
  PauseCircle, 
  Volume2, 
  VolumeX, 
  Settings, 
  Award, 
  Brain, 
  Lightbulb, 
  Bookmark, 
  Shuffle, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Users, 
  Calendar, 
  FileText, 
  Camera, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Play, 
  Pause, 
  Square, 
  Filter, 
  Search, 
  Download, 
  Upload, 
  Share2, 
  Eye, 
  EyeOff, 
  Heart, 
  HeartOff, 
  Layers, 
  Grid, 
  List, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Minus, 
  X, 
  Check, 
  AlertCircle, 
  Info, 
  HelpCircle, 
  RefreshCw, 
  Maximize2, 
  Minimize2 
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Slider } from "@/components/ui/slider"

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  timeLimit: number
}

interface FlashCard {
  id: string
  front: string
  back: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  lastReviewed: Date
  confidence: number
  timesStudied: number
}

interface InterviewQuestion {
  id: string
  question: string
  type: 'technical' | 'behavioral' | 'coding'
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  expectedDuration: number
  sampleAnswer?: string
  hints?: string[]
}

interface UserStats {
  totalQuizzes: number
  averageScore: number
  topCategory: string
  weakestCategory: string
  studyStreak: number
  totalStudyTime: number
  achievements: string[]
}

interface AssessmentSuiteProps {
  onQuizComplete?: (score: number, category: string) => void
  onFlashcardProgress?: (cardId: string, confidence: number) => void
  onInterviewComplete?: (duration: number, score: number) => void
  examMode?: 'drdo' | 'isro' | 'general'
  initialMode?: 'quiz' | 'flashcards' | 'interview'
  customQuestions?: QuizQuestion[]
  customFlashcards?: FlashCard[]
  customInterviewQuestions?: InterviewQuestion[]
  enableAnalytics?: boolean
  enableVoiceSupport?: boolean
  enableVideoRecording?: boolean
  allowOfflineMode?: boolean
}

const AssessmentSuite: React.FC<AssessmentSuiteProps> = ({
  onQuizComplete,
  onFlashcardProgress,
  onInterviewComplete,
  examMode = 'general',
  initialMode = 'quiz',
  customQuestions = [],
  customFlashcards = [],
  customInterviewQuestions = [],
  enableAnalytics = true,
  enableVoiceSupport = true,
  enableVideoRecording = false,
  allowOfflineMode = false
}) => {
  const [currentMode, setCurrentMode] = useState<'quiz' | 'flashcards' | 'interview' | 'analytics'>(initialMode)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(300) // 5 minutes
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0)
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(enableVoiceSupport)
  const [videoEnabled, setVideoEnabled] = useState(false)
  const [interviewStarted, setInterviewStarted] = useState(false)
  const [interviewTimeRemaining, setInterviewTimeRemaining] = useState(1800) // 30 minutes
  const [currentInterviewQuestionIndex, setCurrentInterviewQuestionIndex] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [userStats, setUserStats] = useState<UserStats>({
    totalQuizzes: 0,
    averageScore: 0,
    topCategory: 'Mathematics',
    weakestCategory: 'Physics',
    studyStreak: 0,
    totalStudyTime: 0,
    achievements: []
  })

  // Sample data - replace with actual data from your backend
  const sampleQuestions: QuizQuestion[] = [
    {
      id: '1',
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctAnswer: 1,
      explanation: 'Binary search has O(log n) time complexity because it divides the search space in half with each comparison.',
      difficulty: 'medium',
      category: 'Computer Science',
      timeLimit: 60
    },
    {
      id: '2',
      question: 'Which rocket is used by ISRO for launching satellites to geostationary orbit?',
      options: ['PSLV', 'GSLV', 'SSLV', 'RLV'],
      correctAnswer: 1,
      explanation: 'GSLV (Geosynchronous Satellite Launch Vehicle) is designed to place satellites in geostationary orbit.',
      difficulty: 'medium',
      category: 'Space Technology',
      timeLimit: 45
    }
  ]

  const sampleFlashcards: FlashCard[] = [
    {
      id: '1',
      front: 'Newton\'s First Law',
      back: 'An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.',
      category: 'Physics',
      difficulty: 'easy',
      lastReviewed: new Date(),
      confidence: 3,
      timesStudied: 5
    },
    {
      id: '2',
      front: 'What is Big O notation?',
      back: 'Big O notation is used to describe the computational complexity of an algorithm in terms of time and space requirements as the input size grows.',
      category: 'Computer Science',
      difficulty: 'medium',
      lastReviewed: new Date(),
      confidence: 4,
      timesStudied: 3
    }
  ]

  const sampleInterviewQuestions: InterviewQuestion[] = [
    {
      id: '1',
      question: 'Explain the difference between supervised and unsupervised learning.',
      type: 'technical',
      category: 'Machine Learning',
      difficulty: 'medium',
      expectedDuration: 300,
      sampleAnswer: 'Supervised learning uses labeled data to train models, while unsupervised learning finds patterns in unlabeled data.',
      hints: ['Think about data labeling', 'Consider the learning objectives', 'Examples of each type']
    },
    {
      id: '2',
      question: 'Write a function to reverse a linked list.',
      type: 'coding',
      category: 'Data Structures',
      difficulty: 'medium',
      expectedDuration: 900,
      hints: ['Use three pointers', 'Iterate through the list', 'Update connections']
    }
  ]

  const questions = customQuestions.length > 0 ? customQuestions : sampleQuestions
  const flashcards = customFlashcards.length > 0 ? customFlashcards : sampleFlashcards
  const interviewQuestions = customInterviewQuestions.length > 0 ? customInterviewQuestions : sampleInterviewQuestions

  const currentQuestion = questions[currentQuestionIndex]
  const currentFlashcard = flashcards[currentFlashcardIndex]
  const currentInterviewQuestion = interviewQuestions[currentInterviewQuestionIndex]

  // Timer effect for quiz
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning && timeRemaining > 0 && !quizCompleted) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false)
            handleQuizComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning, timeRemaining, quizCompleted])

  // Timer effect for interview
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (interviewStarted && interviewTimeRemaining > 0) {
      interval = setInterval(() => {
        setInterviewTimeRemaining((prev) => {
          if (prev <= 1) {
            setInterviewStarted(false)
            handleInterviewComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [interviewStarted, interviewTimeRemaining])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(answerIndex)
      setShowExplanation(true)
      if (answerIndex === currentQuestion.correctAnswer) {
        setScore((prev) => prev + 1)
      }
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      handleQuizComplete()
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    }
  }

  const handleQuizComplete = () => {
    setQuizCompleted(true)
    setIsTimerRunning(false)
    const finalScore = (score / questions.length) * 100
    onQuizComplete?.(finalScore, currentQuestion.category)
  }

  const startQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowExplanation(false)
    setQuizCompleted(false)
    setTimeRemaining(300)
    setIsTimerRunning(true)
  }

  const handleFlashcardFlip = () => {
    setShowFlashcardAnswer(!showFlashcardAnswer)
  }

  const handleFlashcardConfidence = (confidence: number) => {
    const updatedCard = { ...currentFlashcard, confidence, timesStudied: currentFlashcard.timesStudied + 1 }
    onFlashcardProgress?.(currentFlashcard.id, confidence)
    
    if (currentFlashcardIndex < flashcards.length - 1) {
      setCurrentFlashcardIndex((prev) => prev + 1)
    } else {
      setCurrentFlashcardIndex(0)
    }
    setShowFlashcardAnswer(false)
  }

  const handleInterviewStart = () => {
    setInterviewStarted(true)
    setCurrentInterviewQuestionIndex(0)
    setInterviewTimeRemaining(1800)
  }

  const handleInterviewComplete = () => {
    setInterviewStarted(false)
    const duration = 1800 - interviewTimeRemaining
    onInterviewComplete?.(duration, 85) // Sample score
  }

  const handleRecordingToggle = () => {
    setIsRecording(!isRecording)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/20 text-green-400'
      case 'medium': return 'bg-yellow-500/20 text-yellow-400'
      case 'hard': return 'bg-red-500/20 text-red-400'
      default: return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'computer science': return <Brain className="w-4 h-4" />
      case 'mathematics': return <Target className="w-4 h-4" />
      case 'physics': return <Zap className="w-4 h-4" />
      case 'space technology': return <Star className="w-4 h-4" />
      default: return <BookOpen className="w-4 h-4" />
    }
  }

  const renderQuizInterface = () => (
    <div className="bg-card">
      <div className="space-y-6">
        {/* Quiz Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
              {examMode.toUpperCase()} Mode
            </Badge>
            <Badge variant="outline" className={getDifficultyColor(currentQuestion?.difficulty || 'medium')}>
              {currentQuestion?.difficulty || 'Medium'}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              {formatTime(timeRemaining)}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
            >
              {isTimerRunning ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span>Score: {score}/{questions.length}</span>
          </div>
          <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="h-2" />
        </div>

        {!quizCompleted ? (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                {getCategoryIcon(currentQuestion?.category || '')}
                <CardTitle className="text-lg">{currentQuestion?.question}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup value={selectedAnswer?.toString()} onValueChange={(value) => handleAnswerSelect(parseInt(value))}>
                {currentQuestion?.options.map((option, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label 
                        htmlFor={`option-${index}`} 
                        className={`flex-1 p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedAnswer === index
                            ? index === currentQuestion.correctAnswer
                              ? 'bg-green-500/20 border-green-500/50 text-green-400'
                              : 'bg-red-500/20 border-red-500/50 text-red-400'
                            : selectedAnswer !== null && index === currentQuestion.correctAnswer
                            ? 'bg-green-500/20 border-green-500/50 text-green-400'
                            : 'bg-secondary/50 border-border hover:bg-secondary/70'
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                        {option}
                      </Label>
                    </div>
                  </motion.div>
                ))}
              </RadioGroup>

              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <Alert>
                    <Info className="w-4 h-4" />
                    <AlertDescription>
                      <strong>Explanation:</strong> {currentQuestion?.explanation}
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestionIndex === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null}
                  className="bg-primary hover:bg-primary/90"
                >
                  {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
              <CardDescription>
                Your final score: {score}/{questions.length} ({Math.round((score / questions.length) * 100)}%)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center">
                <div className="text-6xl">
                  {score / questions.length >= 0.8 ? '🎉' : score / questions.length >= 0.6 ? '👍' : '📚'}
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-lg font-medium">
                  {score / questions.length >= 0.8 ? 'Excellent work!' : 
                   score / questions.length >= 0.6 ? 'Good job!' : 'Keep practicing!'}
                </p>
                <p className="text-muted-foreground">
                  Time taken: {formatTime(300 - timeRemaining)}
                </p>
              </div>
              <div className="flex justify-center gap-4">
                <Button onClick={startQuiz} className="bg-primary hover:bg-primary/90">
                  <RotateCw className="w-4 h-4 mr-2" />
                  Retry Quiz
                </Button>
                <Button variant="outline" onClick={() => setCurrentMode('analytics')}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )

  const renderFlashcardInterface = () => (
    <div className="bg-card">
      <div className="space-y-6">
        {/* Flashcard Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
              {currentFlashcard?.category}
            </Badge>
            <Badge variant="outline" className={getDifficultyColor(currentFlashcard?.difficulty || 'medium')}>
              {currentFlashcard?.difficulty}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Card {currentFlashcardIndex + 1} of {flashcards.length}</span>
            <span>Confidence: {currentFlashcard?.confidence || 0}/5</span>
          </div>
          <Progress value={((currentFlashcardIndex + 1) / flashcards.length) * 100} className="h-2" />
        </div>

        {/* Flashcard */}
        <div className="flex justify-center">
          <motion.div
            className="relative w-full max-w-md h-64 cursor-pointer"
            onClick={handleFlashcardFlip}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 w-full h-full rounded-xl"
              initial={false}
              animate={{ rotateY: showFlashcardAnswer ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front of card */}
              <div
                className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl border border-border/50 flex items-center justify-center p-6"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-center space-y-4">
                  <BookOpen className="w-8 h-8 text-primary mx-auto" />
                  <p className="text-lg font-medium text-center">{currentFlashcard?.front}</p>
                  <p className="text-sm text-muted-foreground">Click to reveal answer</p>
                </div>
              </div>
              
              {/* Back of card */}
              <div
                className="absolute inset-0 w-full h-full bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl border border-border/50 flex items-center justify-center p-6"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="text-center space-y-4">
                  <Lightbulb className="w-8 h-8 text-accent mx-auto" />
                  <p className="text-lg font-medium text-center">{currentFlashcard?.back}</p>
                  <p className="text-sm text-muted-foreground">Click to flip back</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Confidence Rating */}
        {showFlashcardAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-center">How confident are you?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Button
                      key={rating}
                      variant={rating <= 2 ? "destructive" : rating <= 3 ? "secondary" : "default"}
                      className={rating >= 4 ? "bg-green-600 hover:bg-green-700" : ""}
                      onClick={() => handleFlashcardConfidence(rating)}
                    >
                      {rating}
                    </Button>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Need more practice</span>
                  <span>Confident</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => {
              setCurrentFlashcardIndex((prev) => (prev > 0 ? prev - 1 : flashcards.length - 1))
              setShowFlashcardAnswer(false)
            }}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setCurrentFlashcardIndex((prev) => (prev < flashcards.length - 1 ? prev + 1 : 0))
              setShowFlashcardAnswer(false)
            }}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Audio Controls */}
        {enableVoiceSupport && (
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="flex items-center gap-2"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {audioEnabled ? 'Audio On' : 'Audio Off'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )

  const renderInterviewInterface = () => (
    <div className="bg-card">
      <div className="space-y-6">
        {/* Interview Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
              {currentInterviewQuestion?.type} Interview
            </Badge>
            <Badge variant="outline" className={getDifficultyColor(currentInterviewQuestion?.difficulty || 'medium')}>
              {currentInterviewQuestion?.difficulty}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              {formatTime(interviewTimeRemaining)}
            </div>
            {enableVideoRecording && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRecordingToggle}
                className={isRecording ? "bg-red-500/20 text-red-400 border-red-500/50" : ""}
              >
                {isRecording ? <Square className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>

        {!interviewStarted ? (
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Mock Interview Session</CardTitle>
              <CardDescription>
                Prepare for your {examMode.toUpperCase()} interview with realistic questions and AI feedback
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">Real Interview Experience</h3>
                  <p className="text-sm text-muted-foreground">Practice with industry-standard questions</p>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Brain className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">AI Feedback</h3>
                  <p className="text-sm text-muted-foreground">Get instant analysis of your responses</p>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold">Performance Tracking</h3>
                  <p className="text-sm text-muted-foreground">Track improvement over time</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="video-enabled">Enable Video Recording</Label>
                  <Switch 
                    id="video-enabled"
                    checked={videoEnabled}
                    onCheckedChange={setVideoEnabled}
                    disabled={!enableVideoRecording}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="audio-enabled">Enable Audio</Label>
                  <Switch 
                    id="audio-enabled"
                    checked={audioEnabled}
                    onCheckedChange={setAudioEnabled}
                  />
                </div>
              </div>

              <div className="flex justify-center">
                <Button onClick={handleInterviewStart} className="bg-primary hover:bg-primary/90">
                  <Play className="w-4 h-4 mr-2" />
                  Start Interview
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Question {currentInterviewQuestionIndex + 1} of {interviewQuestions.length}
                </CardTitle>
                <Badge variant="outline">
                  Expected: {Math.floor((currentInterviewQuestion?.expectedDuration || 0) / 60)}m
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-secondary/30 rounded-lg">
                <p className="text-lg font-medium mb-4">{currentInterviewQuestion?.question}</p>
                {currentInterviewQuestion?.type === 'coding' && (
                  <div className="bg-background/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Code your solution below:</p>
                    <Textarea 
                      placeholder="// Write your code here..."
                      className="min-h-32 font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Hints */}
              {currentInterviewQuestion?.hints && (
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Show Hints
                  </Button>
                </div>
              )}

              {/* Recording Status */}
              {enableVideoRecording && (
                <div className="flex items-center justify-center space-x-4 p-4 bg-secondary/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                    <span className="text-sm">Video: {videoEnabled ? 'On' : 'Off'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {audioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    <span className="text-sm">Audio: {audioEnabled ? 'On' : 'Off'}</span>
                  </div>
                  {isRecording && (
                    <div className="flex items-center gap-2 text-red-400">
                      <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                      <span className="text-sm">Recording</span>
                    </div>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between">
                <Button
                  variant="outline"
                  onClick={() => setCurrentInterviewQuestionIndex((prev) => Math.max(0, prev - 1))}
                  disabled={currentInterviewQuestionIndex === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <Button
                  onClick={() => {
                    if (currentInterviewQuestionIndex < interviewQuestions.length - 1) {
                      setCurrentInterviewQuestionIndex((prev) => prev + 1)
                    } else {
                      handleInterviewComplete()
                    }
                  }}
                  className="bg-primary hover:bg-primary/90"
                >
                  {currentInterviewQuestionIndex === interviewQuestions.length - 1 ? 'Finish' : 'Next'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div className="bg-card">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Quizzes</p>
                  <p className="text-2xl font-bold">{userStats.totalQuizzes}</p>
                </div>
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                  <p className="text-2xl font-bold">{userStats.averageScore}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Study Streak</p>
                  <p className="text-2xl font-bold">{userStats.studyStreak}</p>
                </div>
                <Award className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Study Time</p>
                  <p className="text-2xl font-bold">{userStats.totalStudyTime}h</p>
                </div>
                <Clock className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Mathematics', 'Physics', 'Computer Science', 'Space Technology'].map((category) => (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{category}</span>
                      <span>{Math.floor(Math.random() * 40) + 60}%</span>
                    </div>
                    <Progress value={Math.floor(Math.random() * 40) + 60} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Quiz Master', description: 'Completed 10 quizzes', icon: Trophy },
                  { name: 'Perfect Score', description: 'Scored 100% on a quiz', icon: Star },
                  { name: 'Study Streak', description: '7 days in a row', icon: Award },
                  { name: 'Fast Learner', description: 'Completed flashcards in record time', icon: Zap }
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                    <achievement.icon className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium">{achievement.name}</p>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Assessment Suite</h1>
              <p className="text-muted-foreground">Comprehensive learning and assessment platform</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => setShowSettings(true)}>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              {allowOfflineMode && (
                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                  Offline Ready
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={currentMode} onValueChange={(value) => setCurrentMode(value as any)} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="quiz" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Quiz
            </TabsTrigger>
            <TabsTrigger value="flashcards" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Flashcards
            </TabsTrigger>
            <TabsTrigger value="interview" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Interview
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="quiz" className="mt-6">
            {renderQuizInterface()}
          </TabsContent>
          
          <TabsContent value="flashcards" className="mt-6">
            {renderFlashcardInterface()}
          </TabsContent>
          
          <TabsContent value="interview" className="mt-6">
            {renderInterviewInterface()}
          </TabsContent>
          
          <TabsContent value="analytics" className="mt-6">
            {enableAnalytics && renderAnalytics()}
          </TabsContent>
        </Tabs>

        {/* Settings Dialog */}
        <Dialog open={showSettings} onOpenChange={setShowSettings}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
              <DialogDescription>
                Customize your assessment experience
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="difficulty">Default Difficulty</Label>
                <Select value={difficulty} onValueChange={(value) => setDifficulty(value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Preferred Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="mathematics">Mathematics</SelectItem>
                    <SelectItem value="physics">Physics</SelectItem>
                    <SelectItem value="computer-science">Computer Science</SelectItem>
                    <SelectItem value="space-technology">Space Technology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="voice-support">Voice Support</Label>
                <Switch 
                  id="voice-support"
                  checked={audioEnabled}
                  onCheckedChange={setAudioEnabled}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="analytics">Analytics</Label>
                <Switch 
                  id="analytics"
                  checked={enableAnalytics}
                  onCheckedChange={() => {}}
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export default AssessmentSuite