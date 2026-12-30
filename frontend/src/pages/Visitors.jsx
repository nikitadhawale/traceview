import { useState } from 'react'
import { Download } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import { listLogs, exportLogsUrl } from '../services/logs'
import { Button, Input, Select, PageHeader, Loading, Table, Pagination } from '../components/ui'

export default function Visitors() {
  const [filters, setFilters] = useState({ deviceType: '', browser: '', operatingSystem: '' })
  const [page, setPage] = useState(1)
  const { data, loading, error } = useAsync(() => listLogs({ ...filters, page, limit: 15 }), [filters, page])

  const set = (key) => (e) => { setFilters((f) => ({ ...f, [key]: e.target.value })); setPage(1) }

  if (loading && !data) return <Loading error={error} />

  return (
    <>
      <PageHeader title="Visitor logs" note="Recent clicks on your tracked links — IP addresses are never shown, only derived location">
        <a href={exportLogsUrl(filters)}><Button variant="subtle"><Download size={15} /> Export CSV</Button></a>
      </PageHeader>

      <div className="mb-3 flex flex-wrap gap-3">
        <Select label="Device" value={filters.deviceType} onChange={set('deviceType')} className="w-40">
          <option value="">All devices</option>
          <option>Desktop</option><option>Mobile</option><option>Tablet</option>
        </Select>
        <Select label="Browser" value={filters.browser} onChange={set('browser')} className="w-40">
          <option value="">All browsers</option>
          <option>Chrome</option><option>Firefox</option><option>Safari</option><option>Edge</option>
        </Select>
        <Input label="Operating system" value={filters.operatingSystem} onChange={set('operatingSystem')} className="w-48" placeholder="e.g. Windows" />
      </div>

      <Table head={['Time', 'Tracking ID', 'Browser', 'OS', 'Device', 'Location', 'Referrer']}
        empty={data && !data.items.length && 'No visits match these filters yet.'}>
        {data?.items.map((v) => (
          <tr key={v._id}>
            <td className="whitespace-nowrap">{new Date(v.timestamp).toLocaleString()}</td>
            <td className="font-mono text-xs text-indigo-light">{v.trackingId}</td>
            <td>{v.browser} {v.browserVersion}</td>
            <td>{v.operatingSystem}</td>
            <td>{v.deviceType}</td>
            <td>{[v.approximateLocation?.city, v.approximateLocation?.country].filter(Boolean).join(', ') || 'Unknown'}</td>
            <td className="max-w-[160px] truncate text-slate-500">{v.referrer || '—'}</td>
          </tr>
        ))}
      </Table>
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </>
  )
}
