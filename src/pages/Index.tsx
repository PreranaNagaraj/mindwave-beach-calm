import { useState } from "react";
import MindWaveNavigation from "@/components/MindWaveNavigation";
import HeroSection from "@/components/HeroSection";
import MeditationSection from "@/components/MeditationSection";
import MoodSection from "@/components/MoodSection";
import ResourcesSection from "@/components/ResourcesSection";
import ProfileSection from "@/components/ProfileSection";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "meditation":
        return <MeditationSection />;
      case "mood":
        return <MoodSection />;
      case "resources":
        return <ResourcesSection />;
      case "profile":
        return <ProfileSection />;
      default:
        return <HeroSection onSectionChange={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <MindWaveNavigation 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="relative">
        {renderSection()}
      </main>
    </div>
  );
};

export default Index;