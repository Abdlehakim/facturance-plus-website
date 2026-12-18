import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./document.module.css";

function iso(date: Date) {
  return [String(date.getFullYear()).padStart(4, "0"), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  min?: string;
};

export function DocumentDate({ label, value, onChange, required, min = "" }: Props) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [month, setMonth] = useState<Date | null>(null);

  function openCalendar() {
    const today = iso(new Date());
    const start = value || (min > today ? min : today);
    setMonth(new Date(start.slice(0, 7) + "-01T12:00:00"));
  }

  function select(date: string) {
    onChange(date);
    panel.current?.hidePopover();
    trigger.current?.focus({ preventScroll: true });
  }

  function position() {
    const popup = panel.current;
    const anchor = trigger.current?.parentElement;
    if (!popup || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = popup;
    const top = rect.bottom + height + 6 <= window.innerHeight ? rect.bottom + 6 : rect.top - height - 6;
    popup.style.top = Math.max(8, Math.min(top, window.innerHeight - height - 8)) + "px";
    popup.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)) + "px";
  }

  useLayoutEffect(() => {
    if (!month) return;
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [month]);

  const today = month ? iso(new Date()) : "";
  return (
    <div className="min-w-0">
      <label htmlFor={id}>{label}</label>
      <div className={styles.dateField}>
        <input id={id} type="date" required={required} min={min || undefined} value={value}
          onChange={event => onChange(event.target.value)} />
        <span aria-hidden="true">{value || "AAAA-MM-JJ"}</span>
        <button ref={trigger} type="button" aria-label={"Calendrier · " + label} popoverTarget={id + "-calendar"}
          onClick={openCalendar}>
          <CalendarDays className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div ref={panel} id={id + "-calendar"} popover="auto" role="dialog" aria-label={label}
        className={styles.calendar} onToggle={event => {
          if (event.newState === "open") position();
          else setMonth(null);
        }}>
        {month && (
          <>
            <div className="flex items-center justify-between">
              {[-1, 1].map(step => (
                <button key={step} type="button" aria-label={step < 0 ? "Mois précédent" : "Mois suivant"}
                  disabled={step < 0 ? iso(month).startsWith("0001-01") : iso(month).startsWith("9999-12")}
                  className={step > 0 ? "order-last" : ""}
                  onClick={() => {
                    const next = new Date(month);
                    next.setMonth(month.getMonth() + step);
                    setMonth(next);
                  }}>
                  {step < 0 ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                </button>
              ))}
              <strong aria-live="polite" className="text-sm capitalize">
                {month.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
              </strong>
            </div>
            <div className="my-2 grid grid-cols-7 gap-1 text-center">
              {["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"].map(day => <span key={day} className="text-slate-500">{day}</span>)}
              {Array.from({ length: 42 }, (_, index) => {
                const day = new Date(month);
                day.setDate(1 + index - (month.getDay() + 6) % 7);
                const date = iso(day);
                return (
                  <button key={date} type="button" disabled={date < min || day.getFullYear() < 1 || day.getFullYear() > 9999}
                    aria-label={day.toLocaleDateString("fr-FR", { dateStyle: "long" })}
                    aria-pressed={date === value} aria-current={date === today ? "date" : undefined}
                    data-outside={day.getMonth() !== month.getMonth()} onClick={() => select(date)}>
                    {day.getDate()}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" disabled={today < min} onClick={() => select(today)}>Aujourd’hui</button>
              <button type="button" onClick={() => select("")}>Effacer</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
