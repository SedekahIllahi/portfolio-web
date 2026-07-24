import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";

const socialLinks = [
  { href: "https://github.com/sedekahillahi", label: "GitHub", Icon: GitHubIcon },
  { href: "https://www.linkedin.com/in/chesna-ganendra-putra-wibowo-3b7b94296", label: "LinkedIn", Icon: LinkedInIcon },
  { href: "mailto:chesna.gpw@gmail.com", label: "Email", Icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-0)] py-10">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--color-text-muted)]">
            &copy; {year}{" "}
            <span className="text-[var(--color-text-secondary)] font-medium">Ganendra Wibowo</span>.
            All rights reserved.
          </p>

          <div className="flex items-center gap-1">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-all duration-200"
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
