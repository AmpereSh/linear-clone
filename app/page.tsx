import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ClientsMarquee } from "@/components/landing/ClientsMarquee";
import { BentoGrid } from "@/components/landing/BentoGrid";
import {
  FeatureSection,
  IntakeMockup,
  PlanMockup,
  BuildMockup,
  DiffsMockup,
  MonitorMockup,
} from "@/components/landing/FeatureSection";
import { Changelog } from "@/components/landing/Changelog";
import { Testimonials } from "@/components/landing/Testimonials";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#000212] text-white overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Client logos marquee */}
      <ClientsMarquee />

      {/* 3 Pillar cards: Built for purpose, Powered by AI, Designed for speed */}
      <BentoGrid />

      {/* Feature Section 1: Intake */}
      <FeatureSection
        number="1.0"
        sectionKey="Intake"
        headline={["Make product", "operations self-driving"]}
        subtext="Turn conversations and customer feedback into actionable issues that are routed, labeled, and prioritized for the right team."
        linkHref="#intake"
        mockup={<IntakeMockup />}
        subFeatures={["1.1 Linear Agent +", "1.2 Triage +", "1.3 Customer Requests +", "1.4 Linear Asks +"]}
      />

      {/* Feature Section 2: Plan */}
      <FeatureSection
        number="2.0"
        sectionKey="Plan"
        headline={["Define the", "product direction"]}
        subtext="Plan and navigate from idea to launch. Align your team with product initiatives, strategic roadmaps, and clear, up-to-date PRDs."
        linkHref="#plan"
        mockup={<PlanMockup />}
        subFeatures={["2.1 Projects +", "2.2 Documents +", "2.3 Initiatives +", "2.4 Visual planning +"]}
      />

      {/* Feature Section 3: Build */}
      <FeatureSection
        number="3.0"
        sectionKey="Build"
        headline={["Move work forward", "across teams and agents"]}
        subtext="Build and deploy AI agents that work alongside your team. Work on complex tasks together or delegate entire issues end-to-end."
        linkHref="#build"
        mockup={<BuildMockup />}
        subFeatures={["3.1 Issues +", "3.2 Agents +", "3.3 Linear MCP +", "3.4 Git automations +", "3.5 Cycles +"]}
      />

      {/* Feature Section 4: Diffs */}
      <FeatureSection
        number="4.0"
        sectionKey="Diffs"
        headline={["Review PRs and", "agent output"]}
        subtext="Understand code changes at a glance with structural diffs for human and agent output. Review, discuss, and merge — all within Linear."
        linkHref="#diffs"
        mockup={<DiffsMockup />}
        subFeatures={["4.1 Structural diffs +", "4.2 AI annotations +", "4.3 Merge controls +"]}
      />

      {/* Feature Section 5: Monitor */}
      <FeatureSection
        number="5.0"
        sectionKey="Monitor"
        headline={["Understand", "progress at scale"]}
        subtext="Take the guesswork out of product development with project updates, analytics, and dashboards that surface what needs your attention."
        linkHref="#monitor"
        mockup={<MonitorMockup />}
        subFeatures={["5.1 Pulse +", "5.2 Insights +", "5.3 Dashboards +"]}
      />

      {/* Changelog */}
      <Changelog />

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}
