import Link from "next/link";
import { Footer } from "@/components/Footer";

interface PageShellProps {
  title?: string;
  highlight?: string;
  description?: string;
  hideTitle?: boolean;
  children: React.ReactNode;
}

export function PageShell({ title, highlight, description, hideTitle = false, children }: PageShellProps) {
  return (
    <main className="relative w-full min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        {!hideTitle && title && (
          <div className="text-center mb-12">
            <h1 className="font-syne text-3xl md:text-5xl font-bold mb-4">
              {title}
              {highlight && (
                <>
                  {" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]">
                    {highlight}
                  </span>
                </>
              )}
            </h1>
            {description && (
              <p className="font-space text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>

      <Footer />
    </main>
  );
}
