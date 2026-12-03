import { ExecutiveWaveLoader } from "@/components/layout/ExecutiveWaveLoader";
import { DEMO_PROFILE } from "@/data/profile";
import { AboutSection } from "@/features/about";
import { ConnectSection } from "@/features/connect";
import { ProfileHero } from "@/features/profile";
import { ServicesSection } from "@/features/services";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-background">
      <ExecutiveWaveLoader
        initials={DEMO_PROFILE.initials}
        fullName={DEMO_PROFILE.fullName}
      />
      <ProfileHero />
      <AboutSection />
      <ServicesSection />
      <ConnectSection />
    </main>
  );
}
