"use client";

import { CircleChevronDown, Phone } from "lucide-react";
import { useState } from "react";
import styles from "./nos-clients-page.module.css";

function phoneHref(phone: string) {
  return "tel:" + phone.replace(/[(). -]/g, "");
}

export function DirectoryPhone({ phones, name }: { phones: string[]; name: string }) {
  const [selected, setSelected] = useState(phones[0]);
  const phone = phones.includes(selected) ? selected : phones[0];
  if (!phone) return null;

  return (
    <>
      <div className={styles.phoneRow}>
        {phones.length > 1 ? (
          <label className="relative min-w-0 flex-1">
            <CircleChevronDown aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2 my-auto size-4 text-primary" />
            <select
              dir="ltr"
              aria-label={`Choisir le numéro de téléphone de ${name}`}
              className="h-9 w-full cursor-pointer appearance-none bg-transparent pl-8 outline-none"
              value={phone}
              onChange={event => setSelected(event.target.value)}
            >
              {phones.map(number => <option key={number} value={number}>{number}</option>)}
            </select>
          </label>
        ) : (
          <bdi className="pl-2" dir="ltr">{phone}</bdi>
        )}
        <a
          href={phoneHref(phone)}
          title={`Appeler le ${phone}`}
          aria-label={`Appeler ${name} au ${phone}`}
          className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Phone className="size-4" aria-hidden="true" />
        </a>
      </div>
      <noscript>
        {phones.map(number => (
          <a key={number} dir="ltr" href={phoneHref(number)}>{number}</a>
        ))}
      </noscript>
    </>
  );
}
