"use client";

import type { ProjectSlug } from "@/data/projects";
import { MeridianDemo } from "@/demos/MeridianDemo";
import { CejuscDemo } from "@/demos/CejuscDemo";
import { PaesDemo } from "@/demos/PaesDemo";
import { LidimodaDemo } from "@/demos/LidimodaDemo";

export function ProjectDemoRenderer({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case "meridian":
      return <MeridianDemo />;
    case "cejusc-empresarial":
      return <CejuscDemo />;
    case "paes-servicos":
      return <PaesDemo />;
    case "lidimoda":
      return <LidimodaDemo />;
  }
}
