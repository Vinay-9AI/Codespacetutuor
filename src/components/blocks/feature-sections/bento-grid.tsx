"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { 
  Rocket, 
  Clock, 
  Box, 
  MessageSquare, 
  GraduationCap, 
  Smartphone 
} from "lucide-react";

export function FeaturesSectionBentoGrid() {
  const features = [
    {
      title: "Mission Timeline Slider",
      description: "Interactive ISRO mission exploration with immersive voice-over narration and historical insights.",
      icon: <Clock className="w-8 h-8 text-stellar-gold" />,
      skeleton: <MissionTimelineSkeletonOne />,
      className: "col-span-1 lg:col-span-4 border-b lg:border-r border-cosmic-gray",
    },
    {
      title: "3D Rocket Explorer", 
      description: "Three.js powered PSLV rocket visualization with clickable components and detailed specifications.",
      icon: <Rocket className="w-8 h-8 text-stellar-gold" />,
      skeleton: <RocketExplorerSkeletonTwo />,
      className: "border-b col-span-1 lg:col-span-2 border-cosmic-gray",
    },
    {
      title: "Mission Builder",
      description: "Drag-and-drop mission construction simulator to design your own space missions.",
      icon: <Box className="w-8 h-8 text-stellar-gold" />,
      skeleton: <MissionBuilderSkeletonThree />,
      className: "col-span-1 lg:col-span-3 lg:border-r border-cosmic-gray",
    },
    {
      title: "AI Scientist Chat",
      description: "Interactive conversations with multiple ISRO scientist personas featuring realistic voice synthesis.",
      icon: <MessageSquare className="w-8 h-8 text-stellar-gold" />,
      skeleton: <AIScientistSkeletonFour />,
      className: "col-span-1 lg:col-span-3 border-b lg:border-none border-cosmic-gray",
    },
    {
      title: "Assessment Suite",
      description: "Comprehensive MCQ quizzes, flashcards, and interview preparation for DRDO/ISRO recruitment.",
      icon: <GraduationCap className="w-8 h-8 text-stellar-gold" />,
      skeleton: <AssessmentSkeletonFive />,
      className: "col-span-1 lg:col-span-3 lg:border-r border-cosmic-gray",
    },
    {
      title: "WebAR Integration",
      description: "Experience PSLV rockets in your room with cutting-edge augmented reality technology.",
      icon: <Smartphone className="w-8 h-8 text-stellar-gold" />,
      skeleton: <WebARSkeletonSix />,
      className: "col-span-1 lg:col-span-3",
    },
  ];

  return (
    <div className="relative z-20 mx-auto max-w-7xl py-10 lg:py-40 bg-deep-space-blue">
      <div className="px-8">
        <h4 className="mx-auto max-w-5xl text-center text-3xl font-medium tracking-tight text-space-white lg:text-5xl lg:leading-tight font-sans">
          Explore Space with CodeSpace Tutor
        </h4>

        <p className="mx-auto my-4 max-w-2xl text-center text-sm font-normal text-muted-foreground lg:text-base">
          Immerse yourself in India's space program with interactive learning experiences, AI-powered tutoring, and cutting-edge technology.
        </p>
      </div>

      <div className="relative">
        <div className="mt-12 grid grid-cols-1 rounded-md lg:grid-cols-6 xl:border border-cosmic-gray">
          {features.map((feature) => (
            <FeatureCard key={feature.title} className={feature.className}>
              <div className="flex items-center gap-3 mb-3">
                {feature.icon}
                <FeatureTitle>{feature.title}</FeatureTitle>
              </div>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <div className="h-full w-full mt-4">{feature.skeleton}</div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div 
      className={cn(`relative overflow-hidden p-4 sm:p-8 bg-card hover:bg-card/80 transition-all duration-300`, className)}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
};

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p className="text-left text-lg tracking-tight text-space-white md:text-xl md:leading-snug font-sans font-medium">
      {children}
    </p>
  );
};

const FeatureDescription = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p className="text-left text-sm md:text-base text-muted-foreground font-normal max-w-sm">
      {children}
    </p>
  );
};

const MissionTimelineSkeletonOne = () => {
  return (
    <div className="relative flex h-full gap-4 px-2 py-8">
      <div className="group mx-auto h-full w-full bg-cosmic-gray/30 p-5 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="flex h-full w-full flex-1 flex-col space-y-4">
          <div className="h-4 bg-stellar-gold/20 rounded w-3/4 animate-pulse"></div>
          <div className="h-3 bg-stellar-gold/10 rounded w-1/2 animate-pulse"></div>
          <div className="flex-1 bg-gradient-to-br from-stellar-gold/5 to-nebula-purple/5 rounded flex items-center justify-center">
            <motion.div
              className="w-16 h-16 border-4 border-stellar-gold rounded-full border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-30 w-full bg-gradient-to-t from-deep-space-blue via-deep-space-blue/50 to-transparent" />
    </div>
  );
};

const RocketExplorerSkeletonTwo = () => {
  return (
    <div className="relative flex h-full flex-col items-center justify-center bg-cosmic-gray/20 rounded-lg p-4">
      <motion.div
        className="relative"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-16 h-32 bg-gradient-to-t from-stellar-gold to-nebula-purple rounded-full relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-stellar-gold rounded-full"></div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
            <motion.div
              className="w-12 h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-full opacity-80"
              animate={{ scaleY: [1, 1.5, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
      <div className="mt-4 text-stellar-gold text-sm font-medium">PSLV Model</div>
    </div>
  );
};

const MissionBuilderSkeletonThree = () => {
  return (
    <div className="relative flex h-full gap-4 p-4">
      <div className="flex-1 bg-cosmic-gray/20 rounded-lg p-4">
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="h-8 bg-stellar-gold/20 rounded cursor-pointer hover:bg-stellar-gold/30 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 bg-cosmic-gray/30 rounded-lg p-4 border-2 border-dashed border-stellar-gold/30">
        <div className="text-stellar-gold/50 text-sm text-center">Drop components here</div>
      </div>
    </div>
  );
};

const AIScientistSkeletonFour = () => {
  return (
    <div className="relative flex h-full flex-col bg-cosmic-gray/20 rounded-lg p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-stellar-gold/20 rounded-full"></div>
        <div>
          <div className="h-3 bg-stellar-gold/30 rounded w-20 mb-1"></div>
          <div className="h-2 bg-stellar-gold/20 rounded w-16"></div>
        </div>
      </div>
      <div className="flex-1 space-y-3">
        <div className="bg-nebula-purple/20 p-3 rounded-lg">
          <div className="h-2 bg-nebula-purple/40 rounded w-3/4 mb-2"></div>
          <div className="h-2 bg-nebula-purple/30 rounded w-1/2"></div>
        </div>
        <div className="bg-stellar-gold/20 p-3 rounded-lg ml-8">
          <div className="h-2 bg-stellar-gold/40 rounded w-2/3"></div>
        </div>
      </div>
    </div>
  );
};

const AssessmentSkeletonFive = () => {
  return (
    <div className="relative flex h-full flex-col bg-cosmic-gray/20 rounded-lg p-4">
      <div className="flex justify-between items-center mb-4">
        <div className="h-4 bg-stellar-gold/30 rounded w-32"></div>
        <div className="h-6 bg-nebula-purple/20 rounded-full px-3 py-1 text-xs text-nebula-purple">75%</div>
      </div>
      <div className="space-y-3">
        <div className="p-3 bg-cosmic-gray/30 rounded border-l-4 border-stellar-gold">
          <div className="h-3 bg-stellar-gold/20 rounded w-full mb-2"></div>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-2 bg-stellar-gold/10 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const WebARSkeletonSix = () => {
  return (
    <div className="relative flex h-full items-center justify-center bg-gradient-to-br from-cosmic-gray/20 to-nebula-purple/10 rounded-lg p-4">
      <div className="relative">
        <motion.div
          className="w-24 h-24 border-4 border-stellar-gold/30 rounded-lg relative"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-2 bg-stellar-gold/20 rounded"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-gradient-to-t from-stellar-gold to-nebula-purple rounded-full"></div>
        </motion.div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-stellar-gold rounded-full animate-pulse"></div>
      </div>
      <div className="absolute bottom-2 right-2 text-stellar-gold text-xs">AR Ready</div>
    </div>
  );
};