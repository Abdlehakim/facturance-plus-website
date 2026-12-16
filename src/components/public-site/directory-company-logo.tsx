"use client";

import { useState } from "react";

export function DirectoryCompanyLogo({ src, name }: {
  src: string | null | undefined;
  name: string;
}) {
  const [failed, setFailed] = useState(false);
  const safe = typeof src === "string" && /^\/nos-clients\/logo\/[a-z0-9]+(?:-[a-z0-9]+)*\/[0-9a-f-]{36}$/i.test(src);
  return (
    <h3 className="flex min-h-[88px] items-center justify-center text-center text-lg font-bold leading-snug text-[#0b294d]">
      {safe && !failed ? (
        // Use the live proxy so each request rechecks publication consent.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src!}
          width={144}
          height={72}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-[72px] w-[144px] max-w-full object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <bdi className="min-w-0">{name}</bdi>
      )}
    </h3>
  );
}
