import { useApp } from '../../context/AppContext'
import { StatCard, Panel, AdminTable, Badge } from '../../components/UI'

const ACTIVITY = [
  ['var(--success)', 'Dr. Johnson uploaded MGT101 Notes', '2m ago'],
  ['var(--gold)', '15 new student registrations', '1h ago'],
  ['var(--info)', 'Timetable updated for Sem 3', '3h ago'],
  ['var(--danger)', '5 assignments overdue', '5h ago'],
  ['var(--success)', 'Fatmata Koroma graded: A', '6h ago'],
]

export default function AdminOverview({ setPage }) {
  const { assignments, students, materials } = useApp()
  const pending = assignments.filter(a => !a.done)

  const submissionRows = assignments.map(a => {
    const st = students.find(s => s.id === a.submittedBy)
    return [
      st?.name || 'Unknown',
      `${a.category}: ${a.title.length > 18 ? a.title.slice(0, 18) + '…' : a.title}`,
      a.course,
      <Badge color={a.submission ? 'green' : a.priority === 'high' ? 'red' : 'gold'}>
        {a.submission ? 'Submitted' : 'Pending'}
      </Badge>
    ]
  })

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
        <StatCard label="Total Students" value={students.length} sub="▲ Registered" subType="up" />
        <StatCard label="Pending Grades" value={pending.length} sub={`▼ ${pending.filter(a => a.priority==='high').length} urgent`} subType="down" />
        <StatCard label="Course Materials" value={materials.length} sub="▲ This week" subType="up" />
        <StatCard label="Avg GPA" value="3.2" sub="▲ 0.1 from last sem" subType="up" />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:18 }}>
        <Panel title="Recent Submissions" action="Grade All →" onAction={() => setPage('grading')}>
          <AdminTable cols={['Student','Assignment','Course','Status']} rows={submissionRows} />
        </Panel>

        <Panel title="Recent Activity">
          {ACTIVITY.map(([color, text, time], i) => (
            <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'9px 0', borderBottom: i < ACTIVITY.length-1 ? '1px solid rgba(var(--cream-rgb), 0.06)' : 'none' }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:color, marginTop:5, flexShrink:0 }} />
              <div style={{ flex:1, fontSize:12 }}>{text}</div>
              <div style={{ fontSize:11, color:'var(--muted)', flexShrink:0 }}>{time}</div>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  )
}
