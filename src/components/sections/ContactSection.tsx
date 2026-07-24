"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading, SectionLabel } from "@/components/ui/Heading";

const contactLinks = [
  {
    href: "mailto:chesna.gpw@gmail.com",
    label: "chesna.gpw@gmail.com",
    icon: Mail,
    description: "Email me",
  },
  {
    href: "https://github.com/sedekahillahi",
    label: "github.com/sedekahillahi",
    icon: GitHubIcon,
    description: "GitHub",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/chesna-ganendra-putra-wibowo-3b7b94296",
    label: "linkedin.com/in/chesna-ganendra-putra-wibowo-3b7b94296",
    icon: LinkedInIcon,
    description: "LinkedIn",
    external: true,
  },
];

export function ContactSection() {
  return (
    <Section id="contact" className="border-t border-[var(--color-border-subtle)]">
      <Container>
        <div className="mx-auto max-w-2xl flex flex-col items-center gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>Contact</SectionLabel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <Heading as="h2">
              Let&apos;s connect.
            </Heading>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              I'm currently seeking internship and junior software developer opportunities where I can continue learning,
              contribute to meaningful projects, and grow as an engineer. Whether you have an opportunity, a collaboration idea,
              or simply want to connect, I'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button href="mailto:chesna.gpw@gmail.com" variant="primary" size="lg">
              <Mail size={16} />
              Send me an email
            </Button>
          </motion.div>

          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full flex flex-col gap-3 pt-4"
          >
            {contactLinks.map(({ href, label, icon: Icon, description, external }) => (
              <a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={description}
                className="group flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] px-4 py-3.5 text-left transition-all duration-200 hover:border-[var(--color-surface-3)] hover:bg-[var(--color-surface-2)]"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-2)] text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <div className="flex flex-col gap-0.5 text-left min-w-0">
                  <span className="text-xs text-[var(--color-text-muted)]">{description}</span>
                  <span className="text-sm font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors truncate">
                    {label}
                  </span>
                </div>
              </a>
            ))}

            <div className="flex items-center justify-center gap-1.5 pt-2 text-xs text-[var(--color-text-muted)]">
              <MapPin size={12} />
              <span>Yogyakarta, Indonesia</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
