import type { ReactNode } from "react";
import { CalendarDays, Info, Scale } from "lucide-react";

interface LegalPageShellProps {
  title: string;
  intro: string;
  children: ReactNode;
}

export function LegalPageShell({
  title,
  intro,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="relative overflow-hidden bg-[#042849]">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#f6ad2e]/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/80">
            <Scale className="h-3.5 w-3.5 text-[#f6ad2e]" />
            INFORMATIONS JURIDIQUES
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75 sm:text-base">
            {intro}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-xs text-white/60">
            <CalendarDays className="h-4 w-4" />
            Mise à jour : 21 décembre 2026
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <aside
          role="note"
          className="mb-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"
        >
          <Info className="mt-1 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            Les informations d’immatriculation, la forme juridique, l’hébergeur
            et certaines modalités réglementaires restent à confirmer avant
            publication définitive.
          </p>
        </aside>

        <article className="rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm sm:px-9 sm:py-10">
          <div className="legal-content">{children}</div>
        </article>
      </div>
    </div>
  );
}
