import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
};

const contactLinks = [
  { label: "Email", href: "mailto:raghav140476@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/revron23" },
  { label: "GitHub", href: "https://github.com/revron23" },
  { label: "Phone", href: "tel:+919079211233" }
] as const;

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2", className)}>
      {contactLinks.map((link) => {
        return (
          <a
            key={link.label}
            href={link.href}
            data-cursor="interactive"
            className="group glass-panel hover-panel flex items-center justify-between rounded-[22px] border border-white/8 px-5 py-4 transition duration-[var(--duration-fast)]"
          >
            <span className="flex items-center gap-3 text-lg text-slate-200">
              <span className="rounded-full border border-blue-300/20 bg-blue-300/8 px-2.5 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-blue-200 transition duration-[var(--duration-fast)] group-hover:border-purple-300/40 group-hover:bg-purple-300/14">
                {link.label === "Email" ? "@" : link.label.slice(0, 2)}
              </span>
              {link.label === "Email" ? "raghav140476@gmail.com" : link.label === "Phone" ? "+91 9079211233" : link.label}
            </span>
            <span className="font-display text-xs uppercase tracking-[0.24em] text-slate-400 transition duration-[var(--duration-fast)] group-hover:text-blue-100">
              Open
            </span>
          </a>
        );
      })}
    </div>
  );
}
