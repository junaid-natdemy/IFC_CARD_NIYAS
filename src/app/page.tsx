import { ExecutiveWaveLoader } from "@/components/layout/ExecutiveWaveLoader";
import { ProfileJsonLd } from "@/components/seo/ProfileJsonLd";
import { ACTIVE_PROFILE } from "@/data/profile";
import { AboutSection } from "@/features/about";
import { ConnectSection } from "@/features/connect";
import { ProfileHero } from "@/features/profile";
import { ServicesSection } from "@/features/services";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col bg-background">
      <ProfileJsonLd profile={ACTIVE_PROFILE} />
      <ExecutiveWaveLoader
        initials={ACTIVE_PROFILE.initials}
        fullName={ACTIVE_PROFILE.fullName}
      />
      <ProfileHero profile={ACTIVE_PROFILE} />
      <AboutSection profile={ACTIVE_PROFILE} />
      <ServicesSection profile={ACTIVE_PROFILE} />
      <ConnectSection profile={ACTIVE_PROFILE} />
    </main>
  );
}
