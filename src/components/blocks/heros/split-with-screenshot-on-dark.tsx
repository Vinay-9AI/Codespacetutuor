"use client"

import { ChevronRightIcon } from 'lucide-react'
import { Rocket } from 'lucide-react'
import { motion } from 'motion/react'

export default function SplitWithScreenshotOnDark() {
  return (
    <div className="relative isolate overflow-hidden bg-background">
      {/* Animated space particles */}
      <div className="absolute inset-0 -z-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-stellar-gold rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <svg
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full mask-[radial-gradient(100%_100%_at_top_right,white,transparent)] stroke-white/10"
      >
        <defs>
          <pattern
            x="50%"
            y={-1}
            id="983e3e4c-de6d-4c3f-8d64-b9761d1534cc"
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-cosmic-gray/20">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect fill="url(#983e3e4c-de6d-4c3f-8d64-b9761d1534cc)" width="100%" height="100%" strokeWidth={0} />
      </svg>
      <div
        aria-hidden="true"
        className="absolute top-10 left-[calc(50%-4rem)] -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:top-[calc(50%-30rem)] lg:left-48 xl:left-[calc(50%-24rem)]"
      >
        <div
          style={{
            clipPath:
              'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)',
          }}
          className="aspect-1108/632 w-277 bg-gradient-to-r from-stellar-gold/20 to-nebula-purple/20 opacity-40"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl shrink-0 lg:mx-0 lg:pt-8">
          <div className="flex items-center gap-3">
            <Rocket className="h-11 w-11 text-stellar-gold" />
            <span className="text-xl font-semibold text-space-white font-[var(--font-heading)]">CodeSpace Tutor</span>
          </div>
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-stellar-gold/10 px-3 py-1 text-sm/6 font-semibold text-stellar-gold ring-1 ring-stellar-gold/20 ring-inset font-[var(--font-sans)]">
                What's new
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-muted-foreground font-[var(--font-sans)]">
                <span>ISRO mission modules</span>
                <ChevronRightIcon aria-hidden="true" className="size-5 text-muted-foreground" />
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-5xl font-semibold tracking-tight text-pretty text-space-white sm:text-7xl font-[var(--font-heading)]">
            Master Space Technology with CodeSpace Tutor
          </h1>
          <p className="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl/8 font-[var(--font-sans)]">
            Interactive learning platform for ISRO missions, rocket science, and space exploration. Build missions, explore 3D rockets, and learn from AI scientists.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <a
              href="#"
              className="rounded-md bg-stellar-gold px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs hover:bg-stellar-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stellar-gold font-[var(--font-sans)]"
            >
              Start Learning
            </a>
            <a href="#" className="text-sm/6 font-semibold text-space-white hover:text-stellar-gold font-[var(--font-sans)]">
              View Demo <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:mt-0 lg:mr-0 lg:ml-10 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-304 rounded-md bg-card/50 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-space-white font-[var(--font-heading)]">Mission Control Dashboard</h3>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-cosmic-gray/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-space-white font-[var(--font-sans)]">Chandrayaan-3 Mission</span>
                      <span className="text-xs text-stellar-gold font-[var(--font-sans)]">Active</span>
                    </div>
                    <div className="w-full bg-cosmic-gray rounded-full h-2">
                      <div className="bg-stellar-gold h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div className="bg-cosmic-gray/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-space-white font-[var(--font-sans)]">Rocket Propulsion Lab</span>
                      <span className="text-xs text-nebula-purple font-[var(--font-sans)]">Next</span>
                    </div>
                    <div className="w-full bg-cosmic-gray rounded-full h-2">
                      <div className="bg-nebula-purple h-2 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div className="bg-cosmic-gray/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-space-white font-[var(--font-sans)]">Satellite Deployment</span>
                      <span className="text-xs text-muted-foreground font-[var(--font-sans)]">Completed</span>
                    </div>
                    <div className="w-full bg-cosmic-gray rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full w-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}