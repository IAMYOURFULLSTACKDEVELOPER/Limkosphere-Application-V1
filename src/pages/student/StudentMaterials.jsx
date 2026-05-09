import { useApp } from '../../context/AppContext'
import { Icon } from '../../components/Icons'
import { TitleWithIcon } from '../../components/UI'

const typeIcon = { pdf:'materials', doc:'course', ppt:'analytics' }
const typeColor = {
  pdf:'rgba(var(--sky-deep-rgb), 0.18)',
  doc:'rgba(var(--sky-rgb), 0.18)',
  ppt:'rgba(var(--cream-rgb), 0.14)',
}

export default function StudentMaterials({ navigateToAI }) {
  const { materials } = useApp()

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <TitleWithIcon icon="materials" style={{ marginBottom:4 }}>Course Materials</TitleWithIcon>
      <div style={{ fontSize:13, color:'var(--muted)', marginBottom:16 }}>Notes, past papers & resources</div>
      {materials.map(m => (
        <div key={m.id} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'13px 15px', display:'flex', alignItems:'center', gap:12, marginBottom:10 }}>
          <div style={{ width:40, height:40, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', background: typeColor[m.type] || 'var(--surface2)', flexShrink:0, color:'var(--gold-light)' }}>
            <Icon name={typeIcon[m.type] || 'materials'} size={18} />
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:13, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{m.name}</div>
            <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>{m.course} · {m.size} · {m.uploaded}</div>
          </div>
          <button onClick={() => navigateToAI(m.name)} style={{ background:'rgba(var(--sky-deep-rgb), 0.18)', border:'1px solid rgba(var(--sky-deep-rgb), 0.3)', borderRadius:8, padding:'6px 10px', fontSize:11, color:'var(--gold-light)', cursor:'pointer', flexShrink:0, whiteSpace:'nowrap', fontFamily:'inherit' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
              <Icon name="ai" size={14} />
              <span>Ask AI</span>
            </span>
          </button>
        </div>
      ))}
    </div>
  )
}
