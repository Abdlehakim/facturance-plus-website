import { ChartNoAxesCombined, ClipboardList, ReceiptText, Tags, Truck } from "lucide-react"
import { SolutionIllustration } from "./solution-illustration"

const icons = {
  delivery: Truck,
  order: ClipboardList,
  withholding: ReceiptText,
  margin: ChartNoAxesCombined,
  price: Tags,
}

export function ToolIllustration({ kind }: { kind: "invoice" | "quote" | "tax" | "words" | keyof typeof icons }) {
  if (kind === "invoice") return <SolutionIllustration kind="invoice" />
  const Icon = kind === "quote" || kind === "tax" || kind === "words" ? null : icons[kind]

  return (
    <svg aria-hidden="true" viewBox="0 0 200 104" fill="white" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="100" cy="93" rx="61" ry="5" fill="currentColor" opacity=".1" stroke="none" />
      <path d="M31 39h8m-4-4v8m122-19h10m-5-5v10M45 73h6m-3-3v6" opacity=".45" />
      {Icon && (
        <>
          <circle cx="100" cy="50" r="42" strokeOpacity=".2" />
          <Icon x={70} y={20} size={60} strokeWidth={1.35} />
          <circle cx="133" cy="78" r="15" fill="currentColor" />
          <path d="m126 78 5 5 9-10" fill="none" stroke="white" strokeWidth="3" />
        </>
      )}
      {kind === "quote" && (
        <>
          <rect x="64" y="12" width="68" height="79" rx="6" />
          <rect x="83" y="7" width="30" height="10" rx="4" fill="currentColor" />
          <path d="M77 31h40M77 41h22m9 0h9M77 51h28" opacity=".45" />
          <path d="M76 76q13-24 10-8t11 2l7 3" fill="none" />
          <g transform="rotate(38 130 60)">
            <rect x="123" y="30" width="14" height="52" rx="3" fill="currentColor" />
            <path d="M123 81h14l-7 13z" />
            <path d="M124 40h12m-8 6v29" stroke="white" />
          </g>
        </>
      )}
      {kind === "tax" && (
        <>
          <rect x="62" y="9" width="66" height="82" rx="9" />
          <rect x="72" y="19" width="46" height="18" rx="3" fill="currentColor" fillOpacity=".1" />
          <path d="M94 29h14" strokeWidth="3" />
          <path d="M77 50h1m17 0h1m16 0h1M77 63h1m17 0h1M77 76h1m17 0h1" strokeWidth="7" opacity=".5" />
          <circle cx="129" cy="70" r="21" fill="currentColor" />
          <g stroke="white" strokeWidth="2.5" fill="none">
            <path d="m122 79 14-18" />
            <circle cx="122" cy="63" r="3" /><circle cx="136" cy="77" r="3" />
          </g>
        </>
      )}
      {kind === "words" && (
        <>
          <rect x="50" y="12" width="83" height="39" rx="8" />
          <path d="M63 56v16q0 5 5 5h12m-6-6 6 6-6 6" fill="none" strokeWidth="3" />
          <rect x="87" y="50" width="66" height="41" rx="8" fill="currentColor" />
          <g stroke="none" fontFamily="Arial, sans-serif" fontWeight="700" textAnchor="middle">
            <text x="91" y="38" fill="currentColor" fontSize="19">125 DT</text>
            <text x="120" y="79" fontSize="25">Aa</text>
          </g>
        </>
      )}
    </svg>
  )
}
