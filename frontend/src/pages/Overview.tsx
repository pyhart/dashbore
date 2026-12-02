import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Layout from '../components/Layout'
import api from '../api/client'
import { IconPhone, IconClock, IconWallet, IconUsers, IconPlus, IconArrowUp, IconStudio, IconSpark } from '../icons'

const kpis = [
  { label: 'Calls today', value: '1,284', delta: '+12.4%', icon: IconPhone },
  { label: 'Avg. latency', value: '640 ms', delta: '-8.1%', icon: IconClock },
  { label: 'Cost / hour', value: '$3.42', delta: '-3.2%', icon: IconWallet },
  { label: 'Active users', value: '86', delta: '+4.0%', icon: IconUsers },
]
const bars = [38, 52, 44, 68, 59, 82, 74, 91, 66, 78, 88, 72]
const calls = [
  { id: 'C-10482', user: 'demo@example.com', pipe: 'Deepgram → GPT-4.1 → ElevenLabs', dur: '04:12', cost: '$0.21', ok: true },
  { id: 'C-10481', user: 'admin@example.com', pipe: 'Groq Whisper → Llama 3.3 → Edge', dur: '01:48', cost: '$0.03', ok: true },
  { id: 'C-10480', user: 'sales@example.com', pipe: 'Deepgram → Claude → OpenAI TTS', dur: '07:30', cost: '$0.44', ok: true },
  { id: 'C-10479', user: 'demo@example.com', pipe: 'Whisper → Gemini Flash → Piper', dur: '00:22', cost: '$0.00', ok: false },
  { id: 'C-10478', user: 'ops@example.com', pipe: 'Deepgram → GPT-4.1 → ElevenLabs', dur: '03:05', cost: '$0.16', ok: true },
]

export default function Overview() {
  const { data } = useQuery({ queryKey: ['models-count'], queryFn: async () => (await api.get('/models')).data })
  const n = data ? (data.stt?.length ?? 0) + (data.llm?.length ?? 0) + (data.tts?.length ?? 0) : '—'
  return (
    <Layout>
      <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-foreground tracking-tight">Good to see you</h2>
            <p className="text-sm text-muted-foreground">{n} models available across STT, LLM and TTS.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/studio" className="btn-primary"><IconPlus className="text-base" /> New call</Link>
            <Link to="/studio" className="btn-secondary"><IconStudio className="text-base" /> Cost estimator</Link>
          </div>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map(({ label, value, delta, icon: Icon }) => (
            <div key={label} className="card !p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{label}</span>
                <span className="w-8 h-8 rounded-md bg-primary/10 text-primary grid place-items-center"><Icon className="text-base" /></span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-foreground tracking-tight">{value}</p>
              <p className="mt-1 text-xs text-primary inline-flex items-center gap-1"><IconArrowUp className="text-xs" />{delta} <span className="text-muted-foreground">vs last week</span></p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="card !p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">Call volume</h3>
              <span className="text-xs text-muted-foreground">Last 12 hours</span>
            </div>
            <div className="h-48 flex items-end gap-2">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-primary/15 hover:bg-primary transition-colors" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
          <div className="card !p-5">
            <h3 className="section-title mb-4">Pipeline health</h3>
            {[['STT', 98], ['LLM', 94], ['TTS', 99]].map(([k, v]) => (
              <div key={k as string} className="mb-4 last:mb-0">
                <div className="flex justify-between text-xs mb-1.5"><span className="text-foreground font-medium">{k}</span><span className="text-muted-foreground">{v}% uptime</span></div>
                <div className="h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${v}%` }} /></div>
              </div>
            ))}
            <div className="mt-5 pt-4 border-t border-border text-xs text-muted-foreground flex items-center gap-2">
              <IconSpark className="text-primary text-base" /> All providers operational
            </div>
          </div>
        </div>

        <div className="card !p-0 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h3 className="section-title">Recent calls</h3>
            <Link to="/studio" className="text-xs font-medium text-primary hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground bg-muted/50">
                {['ID', 'User', 'Pipeline', 'Duration', 'Cost', 'Status'].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}
              </tr></thead>
              <tbody>
                {calls.map((c) => (
                  <tr key={c.id} className="border-t border-border hover:bg-muted/40">
                    <td className="px-5 py-3 font-medium text-foreground">{c.id}</td>
                    <td className="px-5 py-3 text-muted-foreground">{c.user}</td>
                    <td className="px-5 py-3 text-muted-foreground">{c.pipe}</td>
                    <td className="px-5 py-3 text-foreground tabular-nums">{c.dur}</td>
                    <td className="px-5 py-3 text-foreground tabular-nums">{c.cost}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${c.ok ? 'bg-primary/10 text-primary' : 'bg-foreground/10 text-foreground'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${c.ok ? 'bg-primary' : 'bg-foreground'}`} />{c.ok ? 'Completed' : 'Dropped'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  )
}
