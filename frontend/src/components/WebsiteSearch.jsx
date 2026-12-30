import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import useDebounce from '../hooks/useDebounce'
import { searchWebsites } from '../services/urls'
import { useEffect } from 'react'

// Debounced autocomplete over the backend's /api/search/websites route.
// Selecting a suggestion fills in the destination URL; the admin can still
// edit it afterwards or ignore search entirely and paste a URL directly.
export default function WebsiteSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const debounced = useDebounce(query, 350)

  useEffect(() => {
    if (debounced.trim().length < 2) { setResults([]); return }
    setLoading(true); setError('')
    searchWebsites(debounced)
      .then(setResults)
      .catch(() => setError('Website search is unavailable right now — you can paste a URL below instead.'))
      .finally(() => setLoading(false))
  }, [debounced])

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-slate-300">
        Search for a website
        <div className="relative mt-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            className="w-full rounded-lg border border-navy-700 bg-navy-950 py-2 pl-9 pr-9 text-slate-100 placeholder:text-slate-500"
            placeholder="e.g. Pexels, Stripe, your-company.com"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading && <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-slate-500" />}
        </div>
      </label>
      {error && <p className="mt-1 text-xs text-amber-400">{error}</p>}
      {!!results.length && (
        <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-navy-700 bg-navy-900 shadow-xl">
          {results.map((r) => (
            <li key={r.domain}>
              <button
                type="button"
                onClick={() => { onSelect(r); setQuery(r.name); setResults([]) }}
                className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-navy-800"
              >
                {r.logo ? <img src={r.logo} alt="" className="h-6 w-6 rounded" /> : <div className="h-6 w-6 rounded bg-navy-700" />}
                <span><span className="block text-sm text-slate-100">{r.name}</span><span className="block text-xs text-slate-500">{r.domain}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {debounced.trim().length >= 2 && !loading && !results.length && !error && (
        <p className="mt-1 text-xs text-slate-500">No matching websites found — paste the URL directly below.</p>
      )}
    </div>
  )
}
