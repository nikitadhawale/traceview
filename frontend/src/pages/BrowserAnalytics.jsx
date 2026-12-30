import AnalyticsBreakdown from './AnalyticsBreakdown'
import { getBrowsers } from '../services/analytics'
export default () => <AnalyticsBreakdown title="Browser analytics" note="Clicks by browser" fetcher={getBrowsers} color="#6366F1" />
