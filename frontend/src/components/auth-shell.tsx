import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import heroMascot from "@/assets/milky-man-hero.png";
import { BrandLogo } from "@/components/brand-logo";

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Brand side */}
      <div className="relative hidden overflow-hidden bg-gradient-hero lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Link to="/">
          <BrandLogo variant="onDark" />
        </Link>
        <div className="relative z-10 flex flex-1 items-center justify-center">
          <img
            src={heroMascot}
            alt="Milky Man mascot"
            className="w-[70%] max-w-md drop-shadow-2xl"
          />
        </div>
        <div className="relative z-10 text-white/90">
          <p className="font-display text-2xl font-bold">
            Fresh Dairy, Delivered Daily.
          </p>
          <p className="mt-2 text-sm text-white/70">
            Trusted by 500+ stores across India.
          </p>
        </div>
        <div className="pointer-events-none absolute -right-24 top-1/4 grid grid-cols-8 gap-2 opacity-20">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="h-1.5 w-1.5 rounded-full bg-white" />
          ))}
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col justify-center bg-background px-6 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-glow"
            >
              <span aria-hidden="true">←</span> Back to Home
            </Link>
          </div>
          <div className="lg:hidden mb-8">
            <Link to="/">
              <BrandLogo />
            </Link>
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          )}
          <div className="mt-8">{children}</div>
          {footer && (
            <div className="mt-6 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
