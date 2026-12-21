"use client";

import { useState } from "react";

export function DirectoryCompanyLogo({ src, name, compact = false }: {
  src: string | null | undefined;
  name: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const safe = typeof src === "string" && /^\/nos-clients\/logo\/[a-z0-9]+(?:-[a-z0-9]+)*\/[0-9a-f-]{36}$/i.test(src);
  return (
    <h3 className={compact
      ? "flex min-h-14 min-w-0 max-w-full items-center font-bold leading-snug wrap-anywhere"
      : "flex min-h-[88px] items-center justify-center text-center text-lg font-bold leading-snug text-[#0b294d]"}>
      {safe && status !== "failed" ? (
        // Use the live proxy so each request rechecks publication consent.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src!}
          width={compact ? 160 : 144}
          height={compact ? 56 : 72}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={compact
            ? "h-14 w-40 max-w-full rounded-md bg-white object-contain px-1"
            : "h-[72px] w-[144px] max-w-full object-contain"}
          data-loading={status === "loading" || undefined}
          ref={image => {
            if (image?.complete) setStatus(image.naturalWidth ? "ready" : "failed");
          }}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("failed")}
        />
      ) : (
        <bdi className="min-w-0">{name}</bdi>
      )}
    </h3>
  );
}
