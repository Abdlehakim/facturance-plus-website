import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolBreadcrumbs } from "./tool-breadcrumbs";

type ToolHeaderProps = {
  title: string;
  breadcrumb?: string;
  children: string;
};

export function ToolHeader({ title, breadcrumb = title, children }: ToolHeaderProps) {
  return (
    <section id="accueil" aria-labelledby="tool-title" className="flex min-h-[calc(100dvh-4rem-1px)] flex-col items-center justify-center border-b border-blue-100 bg-linear-to-b from-blue-50 to-white px-5 py-8 text-center sm:px-8 lg:min-h-[calc(100dvh-4.5rem-1px)] lg:py-10 print:hidden">
      <ToolBreadcrumbs name={breadcrumb} />
      <h1 id="tool-title" className="mx-auto mt-3 max-w-6xl text-balance text-3xl font-bold tracking-tight text-[#0b294d] sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-balance leading-7 text-muted-foreground">{children}</p>
      <Button asChild className="mt-7">
        <a href="#outil">Accéder à l’outil <ArrowDown aria-hidden="true" /></a>
      </Button>
    </section>
  );
}
