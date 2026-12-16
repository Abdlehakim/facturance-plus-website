"use client";

import { Check, ListFilter, LoaderCircle, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import styles from "./nos-clients-page.module.css";

function searchable(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

export function DirectorySectorFilter({ sectors, sector = "" }: { sectors: string[]; sector?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const search = searchable(query);
  const options = search ? sectors.filter(item => searchable(item).includes(search)) : ["", ...sectors];
  const activeId = options.length ? listId + "-" + active : undefined;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (open && activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [open, activeId, query]);

  function showOptions() {
    setQuery("");
    setActive(sectors.indexOf(sector) + 1);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(value: string) {
    close();
    if (value === sector) return;
    const href = value ? "/nos-clients?secteur=" + encodeURIComponent(value) : "/nos-clients";
    startTransition(() => router.push(href, { scroll: false }));
  }

  return (
    <>
      <div ref={root} className={styles.filter} aria-busy={pending}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}>
        <button ref={trigger} type="button" className={styles.filterField}
          aria-label={"Filtrer par secteur d’activité, " + (sector || "Tous les secteurs")}
          aria-expanded={open} aria-controls={open ? listId : undefined}
          aria-disabled={pending}
          onClick={() => {
            if (!pending) open ? close() : showOptions();
          }}
          onKeyDown={event => {
            if (!pending && ["ArrowDown", "ArrowUp"].includes(event.key)) {
              event.preventDefault();
              showOptions();
            }
          }}>
          <span className={styles.filterIcon}><ListFilter aria-hidden="true" className="size-4" /></span>
          <span className="flex-1 truncate text-left">{sector || "Tous les secteurs"}</span>
          {pending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-primary" /> :
            <svg aria-hidden="true" focusable="false" className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4c4.41 0 8 3.59 8 8s-3.59 8-8 8-8-3.59-8-8 3.59-8 8-8m0-2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 13-4-4h8z" />
            </svg>}
        </button>
        {sector && (
          <button type="button" disabled={pending} onClick={() => choose("")}
            aria-label="Effacer le filtre" title="Tous les secteurs"
            className="mr-1 grid size-8 shrink-0 place-items-center rounded-full text-primary hover:bg-blue-50">
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
        {open && (
          <div className={styles.menu} data-scroll-local="">
            <label className={styles.search}>
              <Search aria-hidden="true" className="size-4 shrink-0 text-primary" />
              <input autoFocus type="text" role="combobox" aria-expanded="true" aria-controls={listId}
                aria-autocomplete="list" aria-activedescendant={activeId} autoComplete="off"
                placeholder="Rechercher un secteur…" aria-label="Rechercher un secteur"
                value={query} onChange={event => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={event => {
                  if (event.nativeEvent.isComposing) return;
                  if (event.key === "Escape") close();
                  else if (event.key === "Enter" && options.length) choose(options[active]);
                  else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    if (options.length) setActive((active + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
                  }
                }} />
            </label>
            <ul id={listId} role="listbox" aria-label="Secteurs d’activité" className={styles.options}
              onMouseDown={event => event.preventDefault()}>
              {options.map((value, index) => (
                <li key={value} id={listId + "-" + index} role="option" aria-selected={value === sector}
                  data-active={index === active} onClick={() => choose(value)}>
                  {value || "Tous les secteurs"}
                  {value === sector && <Check aria-hidden="true" className="size-4 shrink-0" />}
                </li>
              ))}
            </ul>
            {!options.length && <p role="status" className="p-3 text-center text-slate-600">Aucun secteur trouvé</p>}
          </div>
        )}
      </div>
      <noscript>
        <form action="/nos-clients" method="get" className="mx-auto mt-3 flex gap-2">
          <select name="secteur" aria-label="Secteur d’activité" defaultValue={sector} className="min-w-0">
            <option value="">Tous les secteurs</option>
            {sectors.map(value => <option key={value} value={value}>{value}</option>)}
          </select>
          <button type="submit">Filtrer</button>
        </form>
      </noscript>
    </>
  );
}
