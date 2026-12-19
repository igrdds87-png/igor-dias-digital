import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { ProjectDetailView } from "@/projects/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projeto não encontrado",
    };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
    ...(project.id === "certidoes"
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      title: `${project.title} | IGOR DIAS DIGITAL`,
      description: project.description,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: `${project.title} | IGOR DIAS DIGITAL`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | IGOR DIAS DIGITAL`,
      description: project.description,
      images: ["/twitter-image.jpg"],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <ProjectDetailView project={project} previous={previous} next={next} />
  );
}
