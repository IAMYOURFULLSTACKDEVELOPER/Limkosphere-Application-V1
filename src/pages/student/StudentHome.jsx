import { useApp } from '../../context/AppContext'
import { StatCard, TitleWithIcon } from '../../components/UI'
import { Icon } from '../../components/Icons'
import { TIMETABLE, DAYS } from '../../data/constants'
import { getTodayKey } from '../../utils/helpers'

function ClassCard({ c }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'13px 15px', display:'flex', alignItems:'center', gap:12, marginBottom:10 }}>
      <div style={{ background:'linear-gradient(135deg, var(--gold), var(--gold-dim))', borderRadius:8, padding:'7px 9px', textAlign:'center', minWidth:50 }}>
        <div style={{ fontSize:12, fontWeight:700, color:'var(--navy)' }}>{c.time}</div>
      </div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:13, fontWeight:600 }}>{c.subject}</div>
        <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>{c.lecturer}</div>
      </div>
      <span style={{ fontSize:11, background:'rgba(var(--sky-rgb), 0.16)', color:'var(--sky)', padding:'3px 8px', borderRadius:6 }}>{c.room}</span>
    </div>
  )
}

function AssignPreview({ a }) {
  const color = a.priority === 'high' ? 'var(--danger)' : a.priority === 'med' ? 'var(--gold)' : 'var(--success)'
  return (
    <div style={{ background:'var(--surface)', borderLeft:`3px solid ${color}`, borderRadius:'var(--radius)', padding:'13px 15px', marginBottom:10 }}>
      <div style={{ fontSize:13, fontWeight:600 }}>{a.title}</div>
      <div style={{ fontSize:11, color:'var(--muted)', marginTop:3 }}>{a.course} · Due {a.due}</div>
      <div style={{ height:3, background:'var(--surface2)', borderRadius:2, marginTop:10, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${a.progress}%`, background:'linear-gradient(90deg,var(--gold),var(--gold-light))', borderRadius:2 }} />
      </div>
    </div>
  )
}

export default function StudentHome({ setPage }) {
  const { user, assignments } = useApp()
  const today = new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })
  const dayKey = getTodayKey()
  const todayClasses = (TIMETABLE[dayKey] || []).slice(0, 2)
  const pending = assignments.filter(a => !a.done).slice(0, 2)

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:2 }}>{today}</div>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:22, marginTop:2, display:'flex', alignItems:'center', gap:8 }}>
          <span>Hello, <span style={{ color:'var(--sky)' }}>{user?.name?.split(' ')[0]}</span></span>
          <span style={{ display:'flex', color:'var(--sky)' }}><Icon name="lecturer" size={18} /></span>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:20 }}>
        <StatCard label="Pending Tasks" value={assignments.filter(a => !a.done).length} />
        <StatCard label="Classes Today" value={(TIMETABLE[dayKey] || []).length} />
      </div>

      {/* Quick AI Banner */}
      <div onClick={() => setPage('ai')} style={{ background:'linear-gradient(135deg, rgba(var(--sky-rgb), 0.14), rgba(var(--sky-deep-rgb), 0.14))', border:'1px solid var(--border2)', borderRadius:'var(--radius)', padding:'14px 16px', display:'flex', alignItems:'center', gap:12, cursor:'pointer', marginBottom:20 }}>
        <span style={{ width:42, height:42, borderRadius:14, background:'rgba(var(--sky-rgb), 0.18)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gold-light)' }}>
          <Icon name="ai" size={22} />
        </span>
        <div>
          <div style={{ fontSize:14, fontWeight:600, color:'var(--text)' }}>AI Study Assistant</div>
          <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>Need help with today's coursework?</div>
        </div>
        <span style={{ marginLeft:'auto', color:'var(--sky)', display:'flex' }}><Icon name="arrowRight" size={18} /></span>
      </div>

      {/* Today's classes */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <TitleWithIcon icon="calendar" size={16}>Today's Classes</TitleWithIcon>
        <span onClick={() => setPage('timetable')} style={{ fontSize:12, color:'var(--sky)', cursor:'pointer' }}>See all</span>
      </div>
      {todayClasses.length
        ? todayClasses.map((c, i) => <ClassCard key={i} c={c} />)
        : <div style={{ fontSize:13, color:'var(--muted)', padding:'12px 0' }}>No classes today.</div>
      }

      {/* Upcoming assignments */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', margin:'20px 0 12px' }}>
        <TitleWithIcon icon="tasks" size={16}>Upcoming Assignments</TitleWithIcon>
        <span onClick={() => setPage('timetable')} style={{ fontSize:12, color:'var(--sky)', cursor:'pointer' }}>See all</span>
      </div>
      {pending.map(a => <AssignPreview key={a.id} a={a} />)}
    </div>
  )
}
