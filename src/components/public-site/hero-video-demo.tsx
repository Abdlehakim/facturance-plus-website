"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";

/**
 * The demo trigger - one compact pill, a small play disc and its label, placed
 * by the hero under the monitor's screen - and the overlay it opens.
 *
 * The iframe is mounted only while the overlay is open, so the homepage loads
 * nothing from YouTube until someone asks for the video, and closing the
 * overlay unmounts the player rather than hiding it - which is what actually
 * stops playback.
 *
 * The one client component in the hero: the surrounding section stays server
 * rendered.
 */

const VIDEO_ID = "ZPkPCZ_Qsjc";

/**
 * Autoplay is set because the player only ever appears in response to a click,
 * never on load. nocookie is YouTube's privacy-enhanced host, and rel=0 keeps
 * the end screen to this channel.
 */
const EMBED_URL = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;

export function HeroVideoDemo({
  /**
   * Position of the trigger's centre inside its nearest positioned ancestor.
   * The hero places it on the monitor's stand on desktop and under the in-flow
   * image on smaller screens, so the coordinates belong to the caller.
   */
  triggerClassName = "left-1/2 top-[38%]",
}: {
  triggerClassName?: string;
} = {}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const close = React.useCallback(() => {
    setIsOpen(false);
    // Back to the control that opened it, so keyboard focus is not lost.
    triggerRef.current?.focus();
  }, []);

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    // Restores whatever the page had, and runs on unmount too, so the document
    // can never be left unscrollable.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close]);

  React.useEffect(() => {
    if (isOpen) {
      closeRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Voir la présentation vidéo de Facturance Plus"
        className={`group pointer-events-auto absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-white/20 bg-[#0b294d]/85 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(2,18,39,0.22)] backdrop-blur transition-colors duration-200 hover:bg-[#0b294d]/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 motion-reduce:transition-none sm:text-[0.8125rem] 3xl:gap-3.5 3xl:py-[0.4375rem] 3xl:pl-2 3xl:pr-6 3xl:text-base ${triggerClassName}`}
      >
        <span className="relative inline-grid place-items-center">
          {/* Decorative only, and never the click target. */}
          <span
            className="pointer-events-none absolute inset-0 animate-[facturance-play-pulse_3.2s_ease-out_infinite] rounded-full bg-sky-300/40 motion-reduce:hidden"
            aria-hidden="true"
          />

          <span className="relative grid size-9 place-items-center rounded-full border border-white/35 bg-[rgba(0,83,153,0.88)] text-white transition duration-200 group-hover:scale-105 group-active:scale-[0.97] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:size-10 3xl:size-11">
            <Play
              className="ml-[2px] size-3.5 fill-current sm:size-4 3xl:size-[1.125rem]"
              aria-hidden="true"
            />
          </span>
        </span>

        Voir Facturance Plus en 1 minute
      </button>

      {isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Présentation vidéo de Facturance Plus"
            className="fixed inset-0 z-[100] grid place-items-center p-4"
          >
            {/* Sibling rather than parent, so a click on the player never
                reaches this handler and only the backdrop closes. */}
            <div
              onClick={close}
              aria-hidden="true"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Height-driven so the 9:16 of the Short is never cropped: the
                smallest of 90% of the viewport height, the height that keeps
                the width within 90vw, and a desktop ceiling. */}
            <div className="relative z-10 aspect-[9/16] h-[min(90vh,160vw,764px)] w-auto">
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Fermer la vidéo"
                /* Anchored to the player, not the overlay: beside its
                   upper-right corner once there is room alongside it, and
                   stacked just above that same corner on narrow screens,
                   where the player already takes nearly the full width. */
                className="absolute -top-3 right-0 z-10 grid size-10 -translate-y-full place-items-center rounded-full bg-white/95 text-[#0b294d] shadow-lg transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent motion-reduce:transition-none sm:left-full sm:right-auto sm:top-0 sm:ml-3 sm:translate-y-0"
              >
                <X className="size-5" aria-hidden="true" />
              </button>

              <iframe
                src={EMBED_URL}
                title="Présentation de Facturance Plus"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="size-full rounded-2xl border border-white/15 bg-black shadow-2xl shadow-slate-950/50"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
