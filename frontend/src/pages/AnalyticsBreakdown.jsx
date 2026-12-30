import { useState } from 'react'
import useAsync from '../hooks/useAsync'
import { Card, PageHeader, Loading, Select } from '../components/ui'
import { BreakdownChart } from '../components/charts'

// One reusable page for Browser / Device / Location analytics — same shape
// of data ({name, value}), different source and color.
export default function AnalyticsBreakdown({ title, note, fetcher, color }) {
  const [range, setRange] = useState('30d')
  const { data, loading, error } = useAsync(() => fetcher({ range }), [range])

  return (
    <>
      <PageHeader title={title} note={note}>
        <Select value={range} onChange={(e) => setRange(e.target.value)} className="w-40">
          <option value="today">Today</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </Select>
      </PageHeader>
      <Card>
        {loading ? <Loading error={error} />
          : data.length ? <BreakdownChart data={data.map((d) => ({ name: d.name || d.country || 'Unknown', value: d.value }))} color={color} />
          : <p className="py-16 text-center text-slate-400">No data for this period yet.</p>}
      </Card>
    </>
  )
}
