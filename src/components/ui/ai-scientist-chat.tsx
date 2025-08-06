"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  Bookmark, 
  BookmarkCheck, 
  MoreHorizontal, 
  Languages, 
  Sparkles,
  Bot,
  User,
  Zap,
  Target,
  Layers,
  Compass
} from 'lucide-react'

interface Message {
  id: string
  content: string
  sender: 'user' | 'ai'
  timestamp: Date
  scientist?: ScientistPersona
  isTyping?: boolean
  isBookmarked?: boolean
  language?: string
}

interface ScientistPersona {
  id: string
  name: string
  title: string
  expertise: string[]
  personality: string
  avatar: string
  color: string
  icon: React.ReactNode
}

const scientists: ScientistPersona[] = [
  {
    id: 'kalam',
    name: 'Dr. Kalam',
    title: 'Inspirational Leader',
    expertise: ['Space Vision', 'Leadership', 'Innovation', 'Youth Development'],
    personality: 'Visionary and inspiring, focuses on dreams and possibilities',
    avatar: '/api/placeholder/40/40',
    color: 'from-yellow-400 to-orange-500',
    icon: <Sparkles className="w-4 h-4" />
  },
  {
    id: 'sivan',
    name: 'Dr. Sivan',
    title: 'Technical Precision',
    expertise: ['Rocket Technology', 'Analytics', 'Technical Systems', 'Engineering'],
    personality: 'Analytical and precise, focuses on technical accuracy',
    avatar: '/api/placeholder/40/40',
    color: 'from-blue-400 to-cyan-500',
    icon: <Zap className="w-4 h-4" />
  },
  {
    id: 'nair',
    name: 'Dr. Nair',
    title: 'Practical Engineer',
    expertise: ['Problem Solving', 'Engineering', 'Implementation', 'Systems'],
    personality: 'Practical and solution-focused, emphasizes real-world applications',
    avatar: '/api/placeholder/40/40',
    color: 'from-green-400 to-emerald-500',
    icon: <Target className="w-4 h-4" />
  },
  {
    id: 'radhakrishnan',
    name: 'Dr. Radhakrishnan',
    title: 'Strategic Planner',
    expertise: ['Mission Architecture', 'Strategic Planning', 'Project Management', 'Vision'],
    personality: 'Strategic and methodical, focuses on long-term planning',
    avatar: '/api/placeholder/40/40',
    color: 'from-purple-400 to-pink-500',
    icon: <Compass className="w-4 h-4" />
  }
]

export default function AIScientistChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Welcome to the ISRO AI Scientist Chat! I\'m here to help you explore space science and technology. Choose a scientist persona to begin our conversation.',
      sender: 'ai',
      timestamp: new Date(),
      scientist: scientists[0]
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [selectedScientist, setSelectedScientist] = useState<ScientistPersona>(scientists[0])
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [waveformActive, setWaveformActive] = useState(false)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: `Thank you for your question! As ${selectedScientist.name}, I bring ${selectedScientist.personality.toLowerCase()} to help you understand this topic. Based on my expertise in ${selectedScientist.expertise.join(', ')}, I can provide detailed insights about your inquiry.`,
        sender: 'ai',
        timestamp: new Date(),
        scientist: selectedScientist
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 2000)
  }

  const toggleVoiceInput = () => {
    setIsListening(!isListening)
    setWaveformActive(!waveformActive)
    // Simulate voice input
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false)
        setWaveformActive(false)
        setInputMessage('What are the key challenges in Mars exploration?')
      }, 3000)
    }
  }

  const toggleSpeech = () => {
    setIsSpeaking(!isSpeaking)
    // Simulate speech synthesis
    if (!isSpeaking) {
      setTimeout(() => {
        setIsSpeaking(false)
      }, 3000)
    }
  }

  const toggleBookmark = (messageId: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, isBookmarked: !msg.isBookmarked }
        : msg
    ))
  }

  const WaveformVisualization = () => (
    <div className="flex items-center space-x-1 px-3 py-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-gradient-to-t from-primary to-accent rounded-full"
          animate={waveformActive ? {
            height: [4, 12, 8, 16, 6, 14, 4],
            opacity: [0.4, 1, 0.6, 1, 0.8, 1, 0.4]
          } : { height: 4, opacity: 0.4 }}
          transition={{
            duration: 1,
            repeat: waveformActive ? Infinity : 0,
            delay: i * 0.1
          }}
        />
      ))}
    </div>
  )

  return (
    <div className="bg-background min-h-screen">
      <Card className="h-screen flex flex-col bg-card border-border">
        <CardHeader className="border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">AI Scientist Chat</h2>
                <p className="text-sm text-muted-foreground">Interactive learning with ISRO experts</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'hi' : 'en')}
              >
                <Languages className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSpeech}
                className={isSpeaking ? 'text-primary' : ''}
              >
                {isSpeaking ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Scientist Selection */}
        <div className="p-4 border-b border-border">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {scientists.map((scientist) => (
              <motion.button
                key={scientist.id}
                onClick={() => setSelectedScientist(scientist)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedScientist.id === scientist.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Avatar className="w-6 h-6">
                  <AvatarImage src={scientist.avatar} alt={scientist.name} />
                  <AvatarFallback className={`bg-gradient-to-br ${scientist.color} text-white text-xs`}>
                    {scientist.name.split(' ')[1]?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{scientist.name}</span>
                {scientist.icon}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] group ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                      {message.sender === 'ai' && message.scientist && (
                        <div className="flex items-center space-x-2 mb-2">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={message.scientist.avatar} alt={message.scientist.name} />
                            <AvatarFallback className={`bg-gradient-to-br ${message.scientist.color} text-white`}>
                              {message.scientist.name.split(' ')[1]?.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">{message.scientist.name}</p>
                            <p className="text-xs text-muted-foreground">{message.scientist.title}</p>
                          </div>
                        </div>
                      )}
                      
                      <div className={`relative rounded-lg p-3 shadow-sm ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground ml-auto'
                          : 'bg-secondary text-secondary-foreground'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/20">
                          <span className="text-xs opacity-70">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          
                          <div className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                            message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                          } flex space-x-1`}>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleBookmark(message.id)}
                              className="h-6 w-6 p-0"
                            >
                              {message.isBookmarked ? (
                                <BookmarkCheck className="w-3 h-3 text-primary" />
                              ) : (
                                <Bookmark className="w-3 h-3" />
                              )}
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <MoreHorizontal className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center space-x-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={selectedScientist.avatar} alt={selectedScientist.name} />
                        <AvatarFallback className={`bg-gradient-to-br ${selectedScientist.color} text-white`}>
                          {selectedScientist.name.split(' ')[1]?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-secondary rounded-lg px-4 py-2">
                        <div className="flex space-x-1">
                          <motion.div
                            className="w-2 h-2 bg-muted-foreground rounded-full"
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-muted-foreground rounded-full"
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-muted-foreground rounded-full"
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div ref={messagesEndRef} />
          </ScrollArea>
        </CardContent>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          {/* Voice Visualization */}
          <AnimatePresence>
            {(isListening || waveformActive) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4"
              >
                <Card className="bg-accent/10 border-accent/20">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                        <span className="text-sm text-foreground">Listening...</span>
                      </div>
                      <WaveformVisualization />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Current Scientist Context */}
          <div className="mb-3">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Chatting with:</span>
              <Badge variant="secondary" className="flex items-center space-x-1">
                {selectedScientist.icon}
                <span>{selectedScientist.name}</span>
              </Badge>
              <Separator orientation="vertical" className="h-4" />
              <span className="text-xs">Expertise: {selectedScientist.expertise.slice(0, 2).join(', ')}</span>
            </div>
          </div>

          {/* Input Controls */}
          <div className="flex space-x-2">
            <Button
              variant={isListening ? "default" : "outline"}
              size="sm"
              onClick={toggleVoiceInput}
              className="shrink-0"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </Button>
            
            <div className="flex-1 relative">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={`Ask ${selectedScientist.name} anything about space science...`}
                className="pr-12 bg-input border-border focus:border-primary focus:ring-primary"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Suggested Questions */}
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              'What is ISRO\'s Mars mission?',
              'How do rockets work?',
              'Future of space exploration',
              'Satellite technology basics'
            ].map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setInputMessage(suggestion)}
                className="text-xs h-7 border-border/50 hover:border-primary/50"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}