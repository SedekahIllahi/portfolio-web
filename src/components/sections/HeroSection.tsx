"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden pt-16 scroll-mt-0"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(60% 0.18 264 / 0.07), transparent)",
        }}
      />

      <Container className="text-center">
        <div className="mx-auto max-w-3xl flex flex-col items-center gap-6">
          {/* Profile Picture */}
          <motion.div
            {...fadeUp(0)}
            className="relative group cursor-pointer"
          >
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 opacity-20 blur-md group-hover:opacity-40 transition duration-500" />
            <div className="relative size-64 rounded-full border border-[var(--color-border)] p-1 bg-[var(--color-surface-1)] backdrop-blur-sm shadow-xl transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/profile_picture.jpg"
                alt="Profile picture"
                width={256}
                height={256}
                className="rounded-full object-cover size-full"
                priority
              />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div {...fadeUp(0.1)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-1)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.2)}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[var(--color-text-primary)] whitespace-nowrap"
          >
            Ganendra{" "}
            <span className="gradient-text">Wibowo</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            {...fadeUp(0.3)}
            className="text-xl sm:text-2xl font-medium text-[var(--color-text-secondary)] tracking-tight"
          >
            Software Engineer
          </motion.p>

          {/* Short introduction */}
          <motion.p
            {...fadeUp(0.4)}
            className="max-w-xl text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed"
          >
            I build modern web applications and explore AI-driven solutions that solve real-world problems.
            I'm passionate about creating clean, scalable software while continuously learning new technologies and improving my craft.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.5)}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Button href="#projects" variant="primary" size="lg">
              View Projects
              <ArrowDown size={16} />
            </Button>
            <Button href="/CV.pdf" variant="outline" size="lg" target="_blank" rel="noopener noreferrer">
              <Download size={15} />
              Download CV
            </Button>
            <Button
              href="https://github.com/sedekahillahi"
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
              GitHub
            </Button>
            <Button
              href="https://www.linkedin.com/in/chesna-ganendra-putra-wibowo-3b7b94296"
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
              LinkedIn
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[var(--color-text-muted)]"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
