import AnalyticsBreakdown from './AnalyticsBreakdown'
import { getLocations } from '../services/analytics'
export default () => (
  <AnalyticsBreakdown
    title="Location analytics"
    note="Approximate, IP-derived country of clicks — not precise GPS location"
    fetcher={getLocations}
    color="#22C55E"
  />
)
