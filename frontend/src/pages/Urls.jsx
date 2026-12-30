import { useState } from 'react'
import { Copy, Pause, Play, Trash2, ExternalLink } from 'lucide-react'
import useAsync from '../hooks/useAsync'
import * as api from '../services/urls'
import { Card, Button, Input, PageHeader, Loading, Table, Pagination, Badge, Toast } from '../components/ui'
import WebsiteSearch from '../components/WebsiteSearch'
import { msg } from '../services/api'

export default function Urls() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [destUrl, setDestUrl] = useState('')
  const [title, setTitle] = useState('')
  const [toast, setToast] = useState({ message: '', tone: 'ok' })
  const [confirmId, setConfirmId] = useState(null)
  const [creating, setCreating] = useState(false)

  const { data, loading, error, reload } = useAsync(
    () => api.listUrls({ search: query, page, limit: 10 }),
    [query, page]
  )

  const create = async (e) => {
    e.preventDefault()
    setCreating(true)
    try {
      await api.createUrl({ title, originalUrl: destUrl })
      setDestUrl(''); setTitle('')
      setToast({ message: 'Tracking link created.', tone: 'ok' })
      reload()
    } catch (err) {
      setToast({ message: msg(err, 'Could not create the tracking link.'), tone: 'error' })
    } finally {
      setCreating(false)
    }
  }

  const copy = (trackingUrl) =>
    navigator.clipboard.writeText(trackingUrl)
      .then(() => setToast({ message: 'Tracking link copied.', tone: 'ok' }))
      .catch(() => setToast({ message: 'Copy failed — select and copy the link manually.', tone: 'error' }))

  const toggle = async (id) => { await api.toggleUrlStatus(id); reload() }
  const del = async (id) => { await api.deleteUrl(id); setConfirmId(null); reload() }

  if (loading && !data) return <Loading error={error} />

  return (
    <>
      <PageHeader title="URL management" note="Search for a website, generate a tracking link, and share it" />
      <Card>
        <form onSubmit={create} className="grid gap-4 md:grid-cols-2">
          <WebsiteSearch onSelect={(r) => setDestUrl(r.url)} />
          <Input label="Destination URL" value={destUrl} onChange={(e) => setDestUrl(e.target.value)}
            placeholder="https://" type="url" pattern="https?://.+" required />
          <Input label="Title (optional)" className="md:col-span-2" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Diwali campaign" />
          <Button className="md:col-span-2 w-fit" disabled={creating}>{creating ? 'Generating…' : 'Generate tracking URL'}</Button>
        </form>
      </Card>

      <div className="my-3"><Toast message={toast.message} tone={toast.tone} /></div>
      <Input className="mb-3 max-w-xs" placeholder="Search links" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} />

      <Table head={['Website', 'Tracking URL', 'Clicks', 'Visitors', 'Status', 'Actions']}
        empty={data && !data.items.length && 'No links match. Create one above or clear the search.'}>
        {data?.items.map((l) => (
          <tr key={l._id}>
            <td className="max-w-[180px] truncate">
              <p className="truncate text-slate-200">{l.title || '(untitled)'}</p>
              <p className="truncate text-xs text-slate-500">{l.originalUrl}</p>
            </td>
            <td className="font-semibold text-indigo-light">{l.trackingUrl}</td>
            <td>{l.totalClicks.toLocaleString()}</td>
            <td>{l.uniqueVisitors.toLocaleString()}</td>
            <td><Badge tone={l.isActive ? 'green' : 'slate'}>{l.isActive ? 'Active' : 'Paused'}</Badge></td>
            <td>
              <div className="flex gap-1">
                <Button variant="ghost" aria-label="Copy link" onClick={() => copy(l.trackingUrl)}><Copy size={15} /></Button>
                <a href={l.originalUrl} target="_blank" rel="noreferrer"><Button variant="ghost" aria-label="Open destination"><ExternalLink size={15} /></Button></a>
                <Button variant="ghost" aria-label={l.isActive ? 'Pause link' : 'Resume link'} onClick={() => toggle(l._id)}>
                  {l.isActive ? <Pause size={15} /> : <Play size={15} />}
                </Button>
                {confirmId === l._id
                  ? <Button variant="danger" onClick={() => del(l._id)} onBlur={() => setConfirmId(null)}>Confirm delete</Button>
                  : <Button variant="ghost" aria-label="Delete link" onClick={() => setConfirmId(l._id)}><Trash2 size={15} /></Button>}
              </div>
            </td>
          </tr>
        ))}
      </Table>
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </>
  )
}
