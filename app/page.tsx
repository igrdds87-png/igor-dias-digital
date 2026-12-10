import { Hero } from "@/components/Hero";
import { OriginStory } from "@/components/OriginStory";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main id="conteudo-principal">
      <Hero />
      <OriginStory />
      <ProjectExplorer />
      <Services />
      <Process />
      <Contact />
    </main>
  );
}
