import AnalyticsBreakdown from './AnalyticsBreakdown'
import { getDevices } from '../services/analytics'
export default () => <AnalyticsBreakdown title="Device analytics" note="Clicks by device type" fetcher={getDevices} color="#8B5CF6" />
