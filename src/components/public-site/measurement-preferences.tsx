"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  readCampaign,
  readMeasurementConsent,
  rememberCampaign,
  saveMeasurementConsent,
  type MeasurementConsent,
} from "@/lib/acquisition-consent";
import { hasPublicMeasurement, updatePublicMeasurement } from "@/lib/public-measurement";

const denied = { analytics: false, marketing: false };
const accepted = { analytics: true, marketing: true };

export function MeasurementPreferences() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<MeasurementConsent>(denied);

  useEffect(() => {
    const sync = () => {
      try {
        const consent = readMeasurementConsent();
        rememberCampaign(location.search);
        updatePublicMeasurement(consent ?? denied, pathname);
        if (!consent && (hasPublicMeasurement || Object.keys(readCampaign(location.search)).length > 0)) {
          setOpen(true);
        }
      } catch {
        // The browser can disable write access to cookies.
      }
    };
    sync();
    window.addEventListener("pageshow", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("focus", sync);
    };
  }, [pathname]);

  function save(consent: MeasurementConsent) {
    try {
      saveMeasurementConsent(consent);
      rememberCampaign(location.search);
      // Read back the cookie so a browser that rejects storage stays opted out.
      updatePublicMeasurement(readMeasurementConsent() ?? denied, pathname);
    } catch {
      updatePublicMeasurement(denied, pathname);
    } finally {
      setOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="mt-2 cursor-pointer rounded-sm underline underline-offset-4 hover:text-white focus-visible:outline-2"
        aria-expanded={open}
        aria-controls="measurement-preferences-panel"
        onClick={() => {
          setDraft(readMeasurementConsent() ?? denied);
          setOpen(previous => !previous);
        }}
      >
        Préférences de mesure
      </button>
      <aside
        id="measurement-preferences-panel"
        hidden={!open}
        aria-labelledby="measurement-preferences-heading"
        className="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-blue-100 bg-white p-4 text-sm text-slate-900 shadow-lg sm:right-auto sm:w-96"
      >
        <h2 id="measurement-preferences-heading" className="font-semibold">Préférences de mesure</h2>
        <p className="mt-1 text-slate-600">La mesure d’audience, des inscriptions et des campagnes est facultative.</p>
        <label className="mt-3 flex items-center gap-2">
          <input type="checkbox" checked={draft.analytics}
            onChange={event => setDraft({ ...draft, analytics: event.target.checked })} />
          Mesure d’audience et des inscriptions
        </label>
        <label className="mt-2 flex items-center gap-2">
          <input type="checkbox" checked={draft.marketing}
            onChange={event => setDraft({ ...draft, marketing: event.target.checked })} />
          Attribution publicitaire
        </label>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={() => save(denied)}>Tout refuser</Button>
          <Button type="button" variant="outline" onClick={() => save(draft)}>Enregistrer</Button>
          <Button type="button" onClick={() => save(accepted)}>Tout accepter</Button>
        </div>
      </aside>
    </>
  );
}
