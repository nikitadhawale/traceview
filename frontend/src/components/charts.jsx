import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts'

const tooltipStyle = { background: '#111833', border: '1px solid #232F5E', borderRadius: 8, color: '#E2E8F0' }

export const TrafficChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <AreaChart data={data} margin={{ left: -15 }}>
      <CartesianGrid stroke="#232F5E" vertical={false} />
      <XAxis dataKey="day" tickLine={false} stroke="#64748B" fontSize={12} />
      <YAxis tickLine={false} axisLine={false} stroke="#64748B" fontSize={12} />
      <Tooltip contentStyle={tooltipStyle} /><Legend />
      <Area name="Clicks" dataKey="clicks" type="monotone" stroke="#6366F1" strokeWidth={2.5} fill="#6366F1" fillOpacity={0.15} />
      <Area name="Visitors" dataKey="visitors" type="monotone" stroke="#8B5CF6" strokeWidth={2} fill="none" />
    </AreaChart>
  </ResponsiveContainer>
)

export const BreakdownChart = ({ data, color = '#6366F1' }) => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
      <XAxis type="number" hide />
      <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} stroke="#94A3B8" fontSize={12} width={90} />
      <Tooltip contentStyle={tooltipStyle} />
      <Bar name="Clicks" dataKey="value" fill={color} radius={[0, 6, 6, 0]} barSize={20} />
    </BarChart>
  </ResponsiveContainer>
)
