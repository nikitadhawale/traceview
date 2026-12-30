import { useEffect, useRef, useState } from 'react'
import { Camera, Mic, MapPin, ScreenShare, Square } from 'lucide-react'
import { Card, PageHeader, Badge } from '../components/ui'
import { listPermissionEvents, logPermissionEvent } from '../services/permissions'

function MediaTest({ icon: Icon, label, kind, getStream, onLogged }) {
  const [status, setStatus] = useState('idle') // idle | active | granted | denied | error
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const start = async () => {
    try {
      const stream = await getStream()
      streamRef.current = stream
      if (videoRef.current) videoRef.current.srcObject = stream
      setStatus('active')
      await logPermissionEvent({ permissionType: kind, permissionResult: 'granted', testStatus: 'completed' }).catch(() => {})
      onLogged?.()
    } catch (err) {
      const result = err.name === 'NotAllowedError' ? 'denied' : 'error'
      setStatus(result)
      await logPermissionEvent({ permissionType: kind, permissionResult: result, testStatus: 'failed' }).catch(() => {})
      onLogged?.()
    }
  }

  const stop = async () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setStatus('idle')
    await logPermissionEvent({ permissionType: kind, permissionResult: 'granted', testStatus: 'stopped' }).catch(() => {})
    onLogged?.()
  }

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white"><Icon size={18} className="text-indigo-light" /> {label}</div>
        <Badge tone={status === 'active' ? 'green' : status === 'denied' ? 'red' : status === 'error' ? 'amber' : 'slate'}>
          {{ idle: 'Not tested', active: 'Active', granted: 'Granted', denied: 'Denied', error: 'Error' }[status]}
        </Badge>
      </div>
      {status === 'active' && <video ref={videoRef} autoPlay muted className="mt-3 w-full rounded-lg bg-black" />}
      <div className="mt-3">
        {status !== 'active'
          ? <button onClick={start} className="rounded-lg bg-indigo px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-light">Test {label.toLowerCase()}</button>
          : <button onClick={stop} className="flex items-center gap-2 rounded-lg bg-red-500/90 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"><Square size={14} /> Stop</button>}
      </div>
    </Card>
  )
}

function LocationTest({ onLogged }) {
  const [status, setStatus] = useState('idle')
  const [coords, setCoords] = useState(null)

  const check = () => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setCoords({ lat: pos.coords.latitude.toFixed(3), lng: pos.coords.longitude.toFixed(3) })
        setStatus('granted')
        await logPermissionEvent({ permissionType: 'location', permissionResult: 'granted', testStatus: 'completed' }).catch(() => {})
        onLogged?.()
      },
      async () => {
        setStatus('denied')
        await logPermissionEvent({ permissionType: 'location', permissionResult: 'denied', testStatus: 'failed' }).catch(() => {})
        onLogged?.()
      }
    )
  }

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-white"><MapPin size={18} className="text-indigo-light" /> Location</div>
        <Badge tone={status === 'granted' ? 'green' : status === 'denied' ? 'red' : 'slate'}>
          {{ idle: 'Not tested', granted: 'Granted', denied: 'Denied' }[status]}
        </Badge>
      </div>
      {coords && <p className="mt-3 text-sm text-slate-300">Approximately {coords.lat}, {coords.lng}</p>}
      <button onClick={check} className="mt-3 rounded-lg bg-indigo px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-light">Check my location</button>
    </Card>
  )
}

export default function PermissionCenter() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  const loadLogs = async () => {
    try {
      const data = await listPermissionEvents()
      setLogs(Array.isArray(data) ? data : data?.events || data?.logs || [])
    } catch {
      setLogs([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLogs()
  }, [])

  return (
    <>
      <PageHeader title="Permission Center" note="Consent-based checks on this device only — nothing is recorded silently, and no media or location content is ever saved" />
      <div className="grid gap-4 sm:grid-cols-2">
        <MediaTest icon={Camera} label="Camera" kind="camera" getStream={() => navigator.mediaDevices.getUserMedia({ video: true })} onLogged={loadLogs} />
        <MediaTest icon={Mic} label="Microphone" kind="microphone" getStream={() => navigator.mediaDevices.getUserMedia({ audio: true })} onLogged={loadLogs} />
        <LocationTest onLogged={loadLogs} />
        <MediaTest icon={ScreenShare} label="Screen sharing" kind="screenShare" getStream={() => navigator.mediaDevices.getDisplayMedia({ video: true })} onLogged={loadLogs} />
      </div>

      <Card className="mt-6">
        <h2 className="mb-3 text-lg text-white">Permission test history</h2>
        {loading ? (
          <p className="text-sm text-slate-400">Loading history...</p>
        ) : logs.length === 0 ? (
          <p className="text-sm text-slate-400">No permission tests logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-700 text-xs uppercase text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Time</th>
                  <th className="py-2 pr-4">Permission</th>
                  <th className="py-2 pr-4">Result</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {logs.map((ev, i) => (
                  <tr key={ev._id || i}>
                    <td className="py-2 pr-4 whitespace-nowrap">{new Date(ev.createdAt || ev.timestamp).toLocaleString()}</td>
                    <td className="py-2 pr-4 capitalize">{ev.permissionType}</td>
                    <td className="py-2 pr-4">
                      <Badge tone={ev.permissionResult === 'granted' ? 'green' : ev.permissionResult === 'denied' ? 'red' : 'amber'}>
                        {ev.permissionResult}
                      </Badge>
                    </td>
                    <td className="py-2 capitalize">{ev.testStatus || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  )
}