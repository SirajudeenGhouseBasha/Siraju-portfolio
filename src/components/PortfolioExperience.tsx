import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { BuildSection } from "@/components/BuildSection";
import { PlatformSection } from "@/components/PlatformSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ClientWorkSection } from "@/components/ClientWorkSection";
import { BuildingNowSection } from "@/components/BuildingNowSection";
import { ContactSection } from "@/components/ContactSection";

interface PortfolioExperienceProps {
  variant: "client" | "recruiter";
}

export function PortfolioExperience({ variant }: PortfolioExperienceProps) {
  const isRecruiter = variant === "recruiter";

  return (
    <>
      <SiteHeader showStack={isRecruiter} />
      <main id="main-content">
        <HeroSection />
        <BuildSection />
        <PlatformSection />
        {isRecruiter && <TechStackSection />}
        <ClientWorkSection tone={isRecruiter ? "dark" : "light"} />
        <BuildingNowSection tone={isRecruiter ? "light" : "dark"} />
        <ContactSection tone={isRecruiter ? "dark" : "light"} />
      </main>
    </>
  );
}
