"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading, SectionLabel } from "@/components/ui/Heading";

const stats = [
  { value: "6+", label: "Major Projects" },
  { value: "4+", label: "Programming Languages" },
  { value: "10+", label: "Technologies Used" },
  { value: "∞", label: "Always Learning" },
];

export function AboutSection() {
  return (
    <Section id="about" className="border-t border-[var(--color-border-subtle)]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionLabel>About Me</SectionLabel>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Heading as="h2">
                Building things<br />
                <span className="text-[var(--color-text-secondary)]">with purpose.</span>
              </Heading>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                I&apos;m an Information Technology student with a strong interest in software engineering,
                artificial intelligence, and backend development. I enjoy turning ideas into practical
                applications that are reliable, maintainable, and user-focused.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                My experience spans full-stack web development, AI-powered applications, and academic
                research projects. Every project is an opportunity to strengthen my technical skills,
                explore new technologies, and build solutions to real-world problems.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                Outside of coding, I enjoy learning about system architecture, experimenting with new
                tools, and continuously improving as a developer. I&apos;m currently seeking opportunities
                where I can contribute, collaborate, and grow as a software engineer.
              </p>
            </motion.div>
          </div>

          {/* Stats side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6 flex flex-col gap-1"
              >
                <span className="text-3xl font-bold text-[var(--color-text-primary)] tracking-tight">
                  {value}
                </span>
                <span className="text-sm text-[var(--color-text-muted)]">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
