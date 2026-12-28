import { useEffect, useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";

const button = "-my-1 -mr-2 grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-blue-100 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-200";

// The number alone, without spaces or unit, so it pastes into a form or a sheet.
export const plainAmount = (millimes: number) => Math.floor(millimes / 1000) + "," + String(millimes % 1000).padStart(3, "0");

// Copy icons for the result values of a calculator. Show copyMessage in one
// role="status" element outside the live region that holds the results.
export function useCopyValue() {
  const [copied, setCopied] = useState<{ key: string; ok: boolean } | null>(null);
  const copyMessage = !copied ? "" : copied.ok ? "Valeur copiée." : "Impossible de copier la valeur.";

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function copyIcon(key: string, label: string, text: string) {
    const active = copied?.key === key ? copied : null;
    const Icon = !active ? Copy : active.ok ? Check : TriangleAlert;
    return (
      <button type="button" className={button} aria-label={label} title={active ? copyMessage : "Copier"}
        onClick={async () => {
          let ok = true;
          try {
            await navigator.clipboard.writeText(text);
          } catch {
            ok = false;
          }
          setCopied({ key, ok });
        }}>
        <Icon className="size-4" aria-hidden="true" />
      </button>
    );
  }

  return { copyIcon, copyMessage };
}
