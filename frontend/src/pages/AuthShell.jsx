export default function AuthShell({ title, note, children }) {
  return (
    <div className="grid min-h-screen bg-navy-950 lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-gradient-to-br from-navy-900 to-navy-950 p-12 text-white lg:flex">
        <p className="font-display text-2xl">TraceView</p>
        <div>
          <h2 className="max-w-md text-5xl leading-tight">Know exactly who clicks, and where they land.</h2>
          <svg viewBox="0 0 420 140" className="mt-10 w-full max-w-md" role="img" aria-label="A click travelling from a tracking link to an analytics report">
            <path d="M20 100 C110 100 110 30 210 30 S310 100 400 60" fill="none" stroke="#8B5CF6" strokeWidth="4" />
            {[[20, 100, 'Link'], [210, 30, 'Click'], [400, 60, 'Insight']].map(([x, y, t]) => (
              <g key={t}><circle cx={x} cy={y} r="9" fill="#6366F1" /><text x={x} y={y + 30} textAnchor="middle" fill="white" fontSize="14">{t}</text></g>
            ))}
          </svg>
        </div>
        <p className="text-slate-400">Privacy-conscious link analytics.</p>
      </section>
      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl text-white">{title}</h1>
          <p className="mb-6 text-slate-400">{note}</p>
          {children}
        </div>
      </main>
    </div>
  )
}
