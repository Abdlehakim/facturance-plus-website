"use client";

import { Check, Copy, Mail, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";

export function DirectoryEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const message = status === "copied" ? "Adresse e-mail copiée" :
    status === "failed" ? "Impossible de copier l’adresse e-mail" : "";
  const Icon = status === "copied" ? Check : status === "failed" ? TriangleAlert : Copy;

  return (
    <div className="flex min-w-0 items-center gap-2">
      <Mail className="size-[18px] shrink-0 text-primary" aria-hidden="true" />
      <a href={"mailto:" + email} title={email} dir="ltr"
        className="min-w-0 flex-1 truncate hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {email}
      </a>
      <button type="button" onClick={copyEmail}
        aria-label={`Copier l’adresse e-mail ${email}`}
        title={message || "Copier l’adresse e-mail"}
        className="-my-1 grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-primary hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-ring">
        <Icon className="size-4" aria-hidden="true" />
      </button>
      <span role="status" className="sr-only">{message}</span>
    </div>
  );
}
