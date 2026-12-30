import { useState } from 'react'
import { Download } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import { getOverview, getBrowsers, getDevices, getLocations, getTopUrls } from '../services/analytics'
import { Card, PageHeader, Loading, Button, Select } from '../components/ui'
import { exportLogsUrl } from '../services/logs'

export default function Reports() {
  const [range, setRange] = useState('30d')
  const overview = useAsync(getOverview)
  const browsers = useAsync(() => getBrowsers({ range }), [range])
  const devices = useAsync(() => getDevices({ range }), [range])
  const locations = useAsync(() => getLocations({ range }), [range])
  const topUrls = useAsync(getTopUrls)

  const loading = [overview, browsers, devices, locations, topUrls].some((q) => q.loading)
  if (loading) return <Loading error={overview.error} />

  const rows = (title, data, keyField) => (
    <Card>
      <h3 className="mb-3 text-lg text-white">{title}</h3>
      <div className="divide-y divide-navy-700 text-sm">
        {data.length ? data.map((d) => (
          <div key={d[keyField] || d.country} className="flex justify-between py-2 text-slate-300">
            <span>{d[keyField] || d.country || 'Unknown'}</span><span className="font-semibold text-white">{d.value}</span>
          </div>
        )) : <p className="py-4 text-slate-500">No data for this period.</p>}
      </div>
    </Card>
  )

  return (
    <>
      <PageHeader title="Reports" note="Summaries built from your actual tracked data">
        <Select value={range} onChange={(e) => setRange(e.target.value)} className="w-40">
          <option value="today">Today</option><option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option><option value="90d">Last 90 days</option>
        </Select>
        <a href={exportLogsUrl({})}><Button variant="subtle"><Download size={15} /> Export raw logs (CSV)</Button></a>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[['Total clicks', overview.data.totalClicks], ['Unique visitors', overview.data.uniqueVisitors],
          ['Tracked URLs', overview.data.totalTrackedUrls], ['Returning visitors', overview.data.returningVisitors]].map(([l, v]) => (
          <Card key={l}><p className="text-sm text-slate-400">{l}</p><p className="mt-2 font-display text-2xl text-white">{v.toLocaleString()}</p></Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {rows('By browser', browsers.data, 'name')}
        {rows('By device', devices.data, 'name')}
        {rows('By country', locations.data, 'country')}
      </div>

      <Card className="mt-4 !p-0">
        <h3 className="p-5 pb-3 text-lg text-white">Top tracked URLs</h3>
        <div className="divide-y divide-navy-700">
          {topUrls.data.map((u) => (
            <div key={u._id} className="flex justify-between px-5 py-2 text-sm text-slate-300">
              <span className="truncate">{u.title || u.originalUrl}</span><span className="font-semibold text-white">{u.totalClicks.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
