import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import trial from "./homepage-trial.module.css";

export function TrialSection() {
  return (
    <section id="essai" className={trial.section} aria-labelledby="trial-title">
      <div className={trial.content}>
        <h2 id="trial-title">Essayez Facturance Plus <span>gratuitement</span></h2>
        <p>Créez votre compte et découvrez l’application pendant 3 jours, sans engagement.</p>
        <div className={trial.actions}>
          <a href={CLIENT_SIGNUP_URL}>Démarrer l’essai gratuit <ArrowRight size={19} aria-hidden="true" /></a>
          <Link href="/pricing">Voir les tarifs</Link>
        </div>
      </div>
    </section>
  );
}
