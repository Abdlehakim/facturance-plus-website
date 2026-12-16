export type SolutionKind = "invoice" | "sales" | "stock"

export function SolutionIllustration({ kind }: { kind: SolutionKind }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 104" fill="white" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="100" cy="91" rx="64" ry="5" fill="currentColor" opacity=".1" stroke="none" />
      <path d="M31 41h8m-4-4v8m124-20h10m-5-5v10M45 73h5m-2-3v6" opacity=".5" />
      {kind === "invoice" && (
        <>
          <rect x="69" y="18" width="60" height="74" rx="6" fill="currentColor" opacity=".2" transform="rotate(10 99 55)" />
          <rect x="63" y="10" width="62" height="78" rx="6" />
          <path d="M74 23h14m-14 41h22" strokeWidth="4" />
          <path d="M74 36h39M74 44h22m9 0h8M74 52h22m9 0h8" opacity=".5" />
          <circle cx="126" cy="71" r="18" fill="currentColor" />
          <path d="m118 71 6 6 11-13" stroke="white" strokeWidth="3" fill="none" />
        </>
      )}
      {kind === "sales" && (
        <>
          <rect x="51" y="18" width="98" height="68" rx="7" />
          <path d="M51 32h98M61 25h1m6 0h1m6 0h1" />
          <path d="M68 74V64m17 10V54m17 20V60m17 14V48" strokeWidth="9" opacity=".28" />
          <path d="m65 55 20-13 17 7 31-22m-12 0h12v12" fill="none" strokeWidth="3" />
          <circle cx="141" cy="73" r="17" fill="currentColor" />
          <circle cx="141" cy="68" r="4" stroke="none" />
          <path d="M133 81c0-9 16-9 16 0" stroke="none" />
        </>
      )}
      {kind === "stock" && (
        <>
          {[ [100, 10], [77, 45], [123, 45] ].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 0 23 11v24L0 47l-23-12V11Z" />
              <path d="M0 23 23 11v24L0 47Z" fill="currentColor" opacity=".2" />
              <path d="M-23 11 0 23l23-12M0 23v24M-12 6l23 11v8" fill="none" />
            </g>
          ))}
        </>
      )}
    </svg>
  )
}
