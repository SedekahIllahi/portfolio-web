import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-svh flex-col items-center justify-center pt-16">
        <Container className="text-center">
          <h1 className="text-8xl font-bold tracking-tight text-[var(--color-surface-3)]">404</h1>
          <p className="mt-4 text-xl font-semibold text-[var(--color-text-primary)]">Page not found</p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:underline underline-offset-4"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
