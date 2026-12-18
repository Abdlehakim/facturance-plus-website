import Image from "next/image";
import Link from "next/link";
import Markdown, { type Components } from "react-markdown";

/**
 * Renders an article body, with the classes the hand-built content blocks used
 * before the articles moved to Markdown, so the page looks the same.
 *
 * Raw HTML in Markdown is not enabled: react-markdown ignores it unless a
 * rehype-raw plugin is added, and none is. Article files stay data.
 *
 * Each renderer takes only the props it needs rather than spreading the rest,
 * which keeps react-markdown's `node` off the DOM elements.
 */

const HEADING_2 = "mt-10 text-2xl font-bold tracking-tight text-[#0b294d]";
const HEADING_3 = "mt-8 text-xl font-bold tracking-tight text-[#0b294d]";
const PARAGRAPH = "mt-5 leading-8 text-muted-foreground";
const LIST_ITEM = "leading-7 text-muted-foreground";
const LINK =
  "rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * The page already owns the article's <h1>, so a "#" in the body renders as an
 * h2. That keeps one h1 per document without silently dropping the text.
 */
const components: Components = {
  h1: ({ children }) => <h2 className={HEADING_2}>{children}</h2>,
  h2: ({ children }) => <h2 className={HEADING_2}>{children}</h2>,
  h3: ({ children }) => <h3 className={HEADING_3}>{children}</h3>,
  h4: ({ children }) => <h4 className={HEADING_3}>{children}</h4>,

  p: ({ children }) => <p className={PARAGRAPH}>{children}</p>,

  ul: ({ children }) => (
    <ul className="mt-5 grid gap-2 pl-5 marker:text-primary [&>li]:list-disc">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 grid gap-2 pl-5 marker:text-primary [&>li]:list-decimal">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className={LIST_ITEM}>{children}</li>,

  // The callout the content blocks used to render: the first paragraph carries
  // the bold title, the rest is the body. Paragraph spacing is reset inside the
  // box, since the default one is tuned for running text.
  blockquote: ({ children }) => (
    <aside className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 [&>p]:mt-2 [&>p]:leading-7 [&>p:first-child]:mt-0">
      {children}
    </aside>
  ),

  strong: ({ children }) => (
    <strong className="font-bold text-[#0b294d]">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,

  code: ({ children }) => (
    <code className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[0.9em] text-[#0b294d]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="mt-5 overflow-x-auto rounded-xl bg-[#0b294d] p-4 text-sm text-blue-50">
      {children}
    </pre>
  ),

  hr: () => <hr className="mt-8" />,

  img: ({ src, alt }) => typeof src === "string" && (
    src.startsWith("/blog/") ||
    src === "https://res.cloudinary.com/j3zhi4du/image/upload/exemple-devis-menuiserie.png" ||
    src === "https://res.cloudinary.com/j3zhi4du/image/upload/exemple-facture-freelance.png"
  ) ? (
    <a href={src} target="_blank" rel="noopener noreferrer" className="block rounded-xl focus-visible:outline-2 focus-visible:outline-primary">
      <Image src={src} unoptimized={src.startsWith("https://")} alt={alt ?? ""} width={1207} height={src.endsWith("exemple-facture-freelance.png") ? 440 : 620}
        className="h-auto w-full rounded-xl border border-slate-200 bg-white" />
      <span className="mt-1 block text-right text-xs font-semibold text-primary underline sm:sr-only">Agrandir la capture (nouvel onglet)</span>
    </a>
  ) : null,

  // Root-relative targets stay inside the site and go through next/link;
  // anything else is treated as leaving it.
  a: ({ href, children }) => {
    if (href?.startsWith("/modeles/") && href.endsWith(".pdf")) {
      return <a href={href} className={LINK} download>{children}</a>;
    }
    if (href && href.startsWith("/")) {
      return (
        <Link href={href} className={LINK}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={LINK}
        target="_blank"
        rel="noreferrer noopener"
      >
        {children}
      </a>
    );
  },
};

export function MarkdownContent({ content }: { content: string }) {
  // Plain-text pipe tables in the comparison guides. Keep other Markdown intact.
  const blocks = content.split(/(^\|[^\n]+\|\r?\n\|(?: *-{3,} *\|)+\r?\n(?:\|[^\n]+\|(?:\r?\n|$))+)/gm);
  return blocks.map((block, index) => {
    if (index % 2 === 0) return <Markdown key={index} components={components}>{block}</Markdown>;
    const [headers, , ...rows] = block.trim().split(/\r?\n/).map(line =>
      line.slice(1, -1).split("|").map(cell => cell.trim()),
    );
    return (
      <div key={index} className="mt-5 overflow-x-auto rounded-xl border border-blue-100">
        <table className="w-full bg-white text-left text-xs tabular-nums text-slate-700 [overflow-wrap:normal] sm:text-sm [&_:is(td,th)]:px-2 [&_:is(td,th)]:py-3 sm:[&_:is(td,th)]:px-3 [&_td]:whitespace-nowrap [&_thead_th]:whitespace-nowrap">
          <thead className="bg-blue-50 text-[#0b294d]">
            <tr>{headers.map(label => <th key={label} scope="col">{label}</th>)}</tr>
          </thead>
          <tbody>{rows.map(([label, ...values]) => (
            <tr key={label} className="border-t border-blue-100">
              <th scope="row">{label}</th>
              {values.map((value, column) => <td key={column}>{value}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    );
  });
}
