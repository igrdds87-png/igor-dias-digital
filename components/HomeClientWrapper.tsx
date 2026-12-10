"use client";

import { useState } from "react";
import { HeroSection } from "@/sections/HeroSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";

export function HomeClientWrapper() {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <main id="conteudo-principal">
      <HeroSection />
      <ProjectsSection />
      <ServicesSection onSelectService={setSelectedService} />
      <ProcessSection />
      <AboutSection />
      <ContactSection preselectedProjectType={selectedService} />
    </main>
  );
}
