import { useRef, useState } from 'react'
import { Camera, Mic, MapPin, ScreenShare, Square } from 'lucide-react'
import { Card, PageHeader, Badge } from '../components/ui'
import { logPermissionEvent } from '../services/permissions'

// Every test here runs only after the admin clicks its own button — the
// browser's native permission prompt is what actually grants access, this
// page never bypasses it. Nothing recorded is kept; only {type, result} is
// sent to the backend for the audit log.
function MediaTest({ icon: Icon, label, kind, getStream }) {
  const [status, setStatus] = useState('idle') // idle | active | granted | denied | error
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const start = async () => {
    try {
      const stream = await getStream()
      streamRef.current = stream
      if (videoRef.current) videoRef.current.srcObject = stream
      setStatus('active')
      logPermissionEvent({ permissionType: kind, permissionResult: 'granted', testStatus: 'completed' }).catch(() => {})
    } catch (err) {
      const result = err.name === 'NotAllowedError' ? 'denied' : 'error'
      setStatus(result)
      logPermissionEvent({ permissionType: kind, permissionResult: result, testStatus: 'failed' }).catch(() => {})
    }
  }

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setStatus('idle')
    logPermissionEvent({ permissionType: kind, permissionResult: 'granted', testStatus: 'stopped' }).catch(() => {})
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

function LocationTest() {
  const [status, setStatus] = useState('idle')
  const [coords, setCoords] = useState(null)

  const check = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude.toFixed(3), lng: pos.coords.longitude.toFixed(3) })
        setStatus('granted')
        logPermissionEvent({ permissionType: 'location', permissionResult: 'granted', testStatus: 'completed' }).catch(() => {})
      },
      () => {
        setStatus('denied')
        logPermissionEvent({ permissionType: 'location', permissionResult: 'denied', testStatus: 'failed' }).catch(() => {})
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
  return (
    <>
      <PageHeader title="Permission Center" note="Consent-based checks on this device only — nothing is recorded silently, and no media or location content is ever saved" />
      <div className="grid gap-4 sm:grid-cols-2">
        <MediaTest icon={Camera} label="Camera" kind="camera" getStream={() => navigator.mediaDevices.getUserMedia({ video: true })} />
        <MediaTest icon={Mic} label="Microphone" kind="microphone" getStream={() => navigator.mediaDevices.getUserMedia({ audio: true })} />
        <LocationTest />
        <MediaTest icon={ScreenShare} label="Screen sharing" kind="screenShare" getStream={() => navigator.mediaDevices.getDisplayMedia({ video: true })} />
      </div>
    </>
  )
}
