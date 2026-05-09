import { useApp } from '../../context/AppContext'
import { Badge, ProgressBar, TitleWithIcon } from '../../components/UI'
import { Icon } from '../../components/Icons'

export default function StudentAssignments({ navigateToAI }) {
  const { assignments, markAssignmentDone } = useApp()

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <TitleWithIcon icon="tasks" style={{ marginBottom:16 }}>Assignment Tracker</TitleWithIcon>
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        <Badge color="gold">All ({assignments.length})</Badge>
        <Badge color="blue">Pending ({assignments.filter(a => !a.done).length})</Badge>
        <Badge color="green">Done ({assignments.filter(a => a.done).length})</Badge>
      </div>
      {assignments.map(a => {
        const pColor = a.priority === 'high' ? 'var(--danger)' : a.priority === 'med' ? 'var(--gold)' : 'var(--success)'
        return (
          <div key={a.id} style={{ background:'var(--surface)', borderLeft:`3px solid ${a.done ? 'var(--success)' : pColor}`, borderRadius:'var(--radius)', padding:'13px 15px', marginBottom:10, opacity: a.done ? 0.75 : 1 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div style={{ fontSize:13, fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                {a.done && <Icon name="check" size={14} style={{ color:'var(--success)' }} />}
                <span>{a.title}</span>
              </div>
              <Badge color={a.priority === 'high' ? 'red' : a.priority === 'med' ? 'gold' : 'green'} style={{ marginLeft:8 }}>
                {a.priority.toUpperCase()}
              </Badge>
            </div>
            <div style={{ fontSize:11, color:'var(--muted)', marginTop:4 }}>{a.course}</div>
            <div style={{ fontSize:11, color:'var(--muted)', marginTop:6, display:'flex', alignItems:'center', gap:6 }}>
              <Icon name="calendar" size={13} />
              <span>Due: {a.due}</span>
            </div>
            <div style={{ marginTop:10 }}>
              <ProgressBar value={a.progress} />
            </div>
            {!a.done && (
              <div style={{ display:'flex', gap:8, marginTop:10 }}>
                <button onClick={() => markAssignmentDone(a.id)} style={{ flex:1, padding:'8px 0', background:'var(--success-bg)', border:'1px solid var(--success-border)', borderRadius:8, color:'var(--success)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                  Mark Done
                </button>
                <button onClick={() => navigateToAI(a.title)} style={{ flex:1, padding:'8px 0', background:'rgba(var(--sky-deep-rgb), 0.18)', border:'1px solid rgba(var(--sky-deep-rgb), 0.32)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
                    <Icon name="ai" size={14} />
                    <span>Get Help</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
