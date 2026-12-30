import { MousePointerClick, Users, Link2, Zap, CalendarClock, Repeat } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import { getOverview, getClicksOverTime, getTopUrls } from '../services/analytics'
import { Card, PageHeader, Loading, Badge } from '../components/ui'
import { TrafficChart } from '../components/charts'

export default function Dashboard() {
  const overview = useAsync(getOverview)
  const traffic = useAsync(() => getClicksOverTime({ range: '30d' }))
  const top = useAsync(getTopUrls)

  if (overview.loading || traffic.loading) return <Loading error={overview.error || traffic.error} />

  const o = overview.data
  const stats = [
    ['Total clicks', o.totalClicks.toLocaleString(), 'All time', MousePointerClick],
    ['Unique visitors', o.uniqueVisitors.toLocaleString(), 'Estimated, by cookie', Users],
    ['Tracked URLs', o.totalTrackedUrls, `${o.activeTrackingUrls} active`, Link2],
    ["Today's clicks", o.todaysClicks.toLocaleString(), 'Since midnight', Zap],
    ['Returning visitors', o.returningVisitors.toLocaleString(), 'Estimated', Repeat],
  ]

  return (
    <>
      <PageHeader title="Overview" note="How your tracked links are performing" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(([label, value, note, Icon]) => (
          <Card key={label}>
            <div className="flex justify-between text-slate-400"><span className="text-sm">{label}</span><Icon size={18} className="text-indigo-light" /></div>
            <p className="mt-3 truncate font-display text-3xl text-white">{value}</p>
            <p className="text-sm text-slate-400">{note}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <h2 className="mb-4 text-xl text-white">Clicks, last 30 days</h2>
        {traffic.data.length ? <TrafficChart data={traffic.data} /> : <p className="py-10 text-center text-slate-400">No clicks yet — create a tracking link to see activity here.</p>}
      </Card>

      <Card className="mt-4 !p-0">
        <h2 className="p-5 pb-0 text-xl text-white">Top performing links</h2>
        <div className="divide-y divide-navy-700">
          {(top.data || []).slice(0, 5).map((u) => (
            <div key={u._id} className="flex items-center justify-between px-5 py-3 text-sm">
              <div className="min-w-0"><p className="truncate text-slate-200">{u.title || u.originalUrl}</p><p className="truncate text-slate-500">{u.originalUrl}</p></div>
              <div className="ml-4 flex items-center gap-3 whitespace-nowrap">
                <Badge tone={u.isActive ? 'green' : 'slate'}>{u.isActive ? 'Active' : 'Paused'}</Badge>
                <span className="font-semibold text-white">{u.totalClicks.toLocaleString()} clicks</span>
              </div>
            </div>
          ))}
          {top.data && !top.data.length && <p className="p-5 text-center text-slate-400">No links yet.</p>}
        </div>
      </Card>
    </>
  )
}
