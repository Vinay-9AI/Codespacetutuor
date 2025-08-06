import MissionTimelineSlider from "@/components/ui/mission-timeline-slider"
import RocketExplorer3D from "@/components/ui/rocket-explorer-3d"
import MissionBuilderSimulator from "@/components/ui/mission-builder-simulator"
import AIScientistChat from "@/components/ui/ai-scientist-chat"
import AssessmentSuite from "@/components/ui/assessment-suite"
import DailyMissionExplorer from "@/components/ui/daily-mission-explorer"
import MissionFailureSimulator from "@/components/ui/mission-failure-simulator"
import SplitWithScreenshotOnDark from "@/components/blocks/heros/split-with-screenshot-on-dark"
import SimpleCenteredWithGradient from "@/components/blocks/ctas/simple-centered-with-gradient"
import { FooterWithGrid } from "@/components/blocks/footers/footer-with-grid"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <SplitWithScreenshotOnDark />
      
      {/* Mission Timeline Section */}
      <section className="py-20 bg-background">
        <MissionTimelineSlider />
      </section>
      
      {/* 3D Rocket Explorer */}
      <section className="py-20 bg-card/50">
        <RocketExplorer3D />
      </section>
      
      {/* Mission Builder */}
      <section className="py-20 bg-background">
        <MissionBuilderSimulator />
      </section>
      
      {/* AI Scientist Chat */}
      <section className="py-20 bg-card/50">
        <AIScientistChat />
      </section>
      
      {/* Assessment Suite */}
      <section className="py-20 bg-background">
        <AssessmentSuite />
      </section>
      
      {/* Daily Mission Explorer */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Daily Mission Explorer
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with the latest space missions, discoveries, and educational content
            </p>
          </div>
          <DailyMissionExplorer autoRotate={true} />
        </div>
      </section>
      
      {/* Mission Failure Simulator */}
      <section className="py-20 bg-background">
        <MissionFailureSimulator />
      </section>
      
      {/* CTA Section */}
      <SimpleCenteredWithGradient />
      
      {/* Footer */}
      <FooterWithGrid />
    </div>
  )
}