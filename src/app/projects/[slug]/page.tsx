import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle2, User } from "lucide-react";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { TechBadge } from "@/components/ui/TechBadge";
import { Button } from "@/components/ui/Button";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Ganendra Wibowo`,
      description: project.description,
      images: [{ url: project.cover }],
    },
  };
}

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-24">
        <Container className="max-w-4xl">
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-150 mb-10 group"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            Back to projects
          </Link>

          {/* Hero image */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] mb-10">
            <Image
              src={project.cover}
              alt={`${project.title} hero image`}
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>

          {/* Title + meta */}
          <div className="mb-10 flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {project.title}
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
              {project.description}
            </p>

            {/* Role badge */}
            {project.role && (
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <User size={14} className="text-[var(--color-accent)]" />
                <span className="font-medium">{project.role}</span>
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                <GitHubIcon size={15} />
                View on GitHub
              </Button>
              {project.liveDemo && (
                <Button
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </Button>
              )}
            </div>
          </div>

          {/* Tech stack */}
          <div className="mb-10 pb-10 border-b border-[var(--color-border)]">
            <SectionBlock title="Tech Stack">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </SectionBlock>
          </div>

          {/* Content sections */}
          <div className="flex flex-col gap-12">
            <SectionBlock title="Overview">
              <div className="flex flex-col gap-4">
                {project.overview.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock title="The Problem">
              <div className="flex flex-col gap-4">
                {project.problem.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock title="The Solution">
              <div className="flex flex-col gap-4">
                {project.solution.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock title="Key Features">
              <ul className="flex flex-col gap-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 mt-0.5 text-[var(--color-accent)]"
                      strokeWidth={1.75}
                    />
                    <span className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionBlock>

            <SectionBlock title="Challenges">
              <div className="flex flex-col gap-4">
                {project.challenges.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </SectionBlock>

            <SectionBlock title="Lessons Learned">
              <div className="flex flex-col gap-4">
                {project.lessons.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-[var(--color-text-secondary)] leading-relaxed">{paragraph}</p>
                ))}
              </div>
            </SectionBlock>

            {/* Benchmark Results */}
            {project.benchmarkResults && project.benchmarkResults.length > 0 && (
              <SectionBlock title="Benchmark Results">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.benchmarkResults.map((result) => (
                    <div
                      key={result.label}
                      className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-5 text-center"
                    >
                      <span className="text-2xl font-bold tracking-tight text-[var(--color-accent)]">
                        {result.value}
                      </span>
                      <span className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
                        {result.label}
                      </span>
                    </div>
                  ))}
                </div>
              </SectionBlock>
            )}

            {/* Gallery */}
            {project.screenshots.length > 0 && (
              <SectionBlock title="Screenshots">
                <ImageGallery
                  images={project.screenshots}
                  alt={project.title}
                  labels={project.screenshotLabels}
                />
              </SectionBlock>
            )}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
