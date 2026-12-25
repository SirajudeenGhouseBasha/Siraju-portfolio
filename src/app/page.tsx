import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { BuildSection } from "@/components/BuildSection";
import { PlatformSection } from "@/components/PlatformSection";
import { ClientWorkSection } from "@/components/ClientWorkSection";
import { BuildingNowSection } from "@/components/BuildingNowSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <BuildSection />
        <PlatformSection />
        <ClientWorkSection tone="light" />
        <BuildingNowSection tone="dark" />
        <ContactSection tone="light" />
      </main>
    </>
  );
}
