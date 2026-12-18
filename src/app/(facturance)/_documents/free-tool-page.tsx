import Link from "next/link";
import type { ReactNode } from "react";
import { ToolHeader } from "@/components/public-site/tool-header";
import { ToolGuide, ToolSection } from "@/components/public-site/tool-guide";
import { Button } from "@/components/ui/button";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";
import styles from "./document.module.css";

type Props = {
  title: string;
  description: string;
  guideTitle: string;
  instructions: string;
  example: string;
  questions: [string, string][];
  article: string;
  articleLabel: string;
  document?: boolean;
  children: ReactNode;
};

export function FreeToolPage({ title, description, guideTitle, instructions, example, questions, article, articleLabel, document, children }: Props) {
  return (
    <div className={document ? styles.page + " homepage-sections" : "homepage-sections"}>
      <ToolHeader title={title}>
        {description}
      </ToolHeader>
      <section id="outil" className={"mx-auto px-4 text-[#0b294d] sm:px-8 print:p-0 " + (document
        ? "max-w-7xl pt-7 pb-10"
        : "flex min-h-[calc(100dvh-var(--home-header))] max-w-6xl flex-col justify-center py-8")}>
        {children}
      </section>
      <ToolGuide>
        <ToolSection title={guideTitle}>
          <p>{instructions}</p>
          {document && <p>Choisissez « Imprimer ou enregistrer en PDF », puis « Enregistrer au format PDF » dans la fenêtre d’impression. Vérifiez l’aperçu avant de quitter la page. Ce modèle ne crée aucune écriture dans Facturance Plus.</p>}
        </ToolSection>
        <ToolSection title="Exemple pratique">
          <p>{example}</p>
          <Link className="block font-semibold text-primary hover:underline" href={"/blog/" + article}>{articleLabel}</Link>
        </ToolSection>
        <ToolSection title="Questions fréquentes">
          {questions.map(([question, answer]) => (
            <div key={question}><h3 className="font-semibold">{question}</h3><p className="mt-1 text-muted-foreground">{answer}</p></div>
          ))}
          <div className="flex flex-wrap items-center gap-5">
            <Button asChild><a href={CLIENT_SIGNUP_URL}>Essayer Facturance Plus sur PC</a></Button>
            <Link href="/#outils-gratuits" className="font-semibold text-primary hover:underline">Tous les outils gratuits</Link>
          </div>
        </ToolSection>
      </ToolGuide>
    </div>
  );
}
