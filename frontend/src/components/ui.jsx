export const Card = ({ className = '', ...p }) => (
  <div className={`rounded-2xl border border-navy-700 bg-navy-900 p-5 ${className}`} {...p} />
)

const variants = {
  primary: 'bg-indigo text-white hover:bg-indigo-light',
  ghost: 'border border-navy-700 bg-transparent hover:border-indigo-light text-slate-200',
  danger: 'bg-red-500/90 text-white hover:bg-red-500',
  subtle: 'bg-navy-800 text-slate-200 hover:bg-navy-700',
}
export const Button = ({ variant = 'primary', className = '', ...p }) => (
  <button className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 ${variants[variant]} ${className}`} {...p} />
)

export const Input = ({ label, className = '', ...p }) => (
  <label className={`block text-sm font-medium text-slate-300 ${className}`}>
    {label}
    <input className="mt-1 w-full rounded-lg border border-navy-700 bg-navy-950 px-3 py-2 font-normal text-slate-100 placeholder:text-slate-500" {...p} />
  </label>
)

export const Select = ({ label, className = '', children, ...p }) => (
  <label className={`block text-sm font-medium text-slate-300 ${className}`}>
    {label}
    <select className="mt-1 w-full rounded-lg border border-navy-700 bg-navy-950 px-3 py-2 font-normal text-slate-100" {...p}>
      {children}
    </select>
  </label>
)

export const PageHeader = ({ title, note, children }) => (
  <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-3xl">{title}</h1>{note && <p className="text-slate-400">{note}</p>}</div>
    <div className="flex gap-2">{children}</div>
  </header>
)

export const Loading = ({ error }) => (
  <p className={`py-20 text-center ${error ? 'text-red-400' : 'text-slate-400'}`}>{error || 'Loading…'}</p>
)

export const Table = ({ head, children, empty }) => (
  <Card className="overflow-x-auto !p-0">
    <table className="w-full min-w-[720px] text-left text-sm">
      <thead className="border-b border-navy-700 text-slate-400">
        <tr>{head.map((h) => <th key={h} className="whitespace-nowrap px-4 py-3 font-medium">{h}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-navy-700 [&_td]:px-4 [&_td]:py-3">{children}</tbody>
    </table>
    {empty && <p className="p-10 text-center text-slate-400">{empty}</p>}
  </Card>
)

export const Pagination = ({ page, pages, onChange }) => (
  <div className="mt-3 flex items-center justify-end gap-3 text-sm text-slate-300">
    <Button variant="ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</Button>
    Page {page} of {pages}
    <Button variant="ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</Button>
  </div>
)

export const Badge = ({ tone = 'slate', children }) => {
  const tones = { slate: 'bg-navy-800 text-slate-300', green: 'bg-emerald-500/15 text-emerald-400', red: 'bg-red-500/15 text-red-400', amber: 'bg-amber-500/15 text-amber-400' }
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}

export const Toast = ({ message, tone = 'ok' }) =>
  message ? (
    <p role="status" className={`mb-3 rounded-lg border px-3 py-2 text-sm ${tone === 'ok' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : 'border-red-500/30 bg-red-500/10 text-red-300'}`}>
      {message}
    </p>
  ) : null
