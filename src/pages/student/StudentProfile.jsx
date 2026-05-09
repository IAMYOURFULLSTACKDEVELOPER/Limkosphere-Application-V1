import { useApp } from '../../context/AppContext'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'

export default function StudentProfile() {
  const { user, signOut, showToast } = useApp()

  const rows = [
    ['course', 'Course', user?.course || 'BBA'],
    ['calendar', 'Semester', user?.semester || 'Semester 3'],
    ['faculty', 'Faculty', user?.faculty || 'FBMG'],
    ['email', 'Email', user?.email || ''],
    ['birthday', 'Date of Birth', user?.dob || 'N/A'],
  ]

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <div style={{ textAlign:'center', padding:'16px 0 20px' }}>
        <div style={{ display:'flex', justifyContent:'center', marginBottom:14 }}>
          <Avatar name={user?.name} size={76} fontSize={26} />
        </div>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20 }}>{user?.name}</div>
        <div style={{ fontSize:12, color:'var(--gold)', marginTop:4, letterSpacing:1 }}>{user?.lid || 'LUC-XXXXX'}</div>
      </div>

      {rows.map(([icon, label, val]) => (
        <div key={label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'14px 16px', marginBottom:10, display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ width:36, height:36, borderRadius:10, background:'var(--surface2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--sky)' }}>
            <Icon name={icon} size={18} />
          </span>
          <div>
            <div style={{ fontSize:11, color:'var(--muted)' }}>{label}</div>
            <div style={{ fontSize:13, marginTop:2, wordBreak:'break-word' }}>{val}</div>
          </div>
        </div>
      ))}

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'6px 0', marginBottom:16, marginTop:4 }}>
        {[['bell','Notifications'],['lock','Privacy & Security'],['help','Help & Support']].map(([icon, label]) => (
          <div key={label} onClick={() => showToast(`${label} coming soon`)} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', cursor:'pointer', borderBottom:'1px solid rgba(var(--cream-rgb), 0.06)' }}>
            <Icon name={icon} size={18} style={{ color:'var(--sky)' }} />
            <span style={{ fontSize:14, fontWeight:500 }}>{label}</span>
            <span style={{ marginLeft:'auto', color:'var(--muted)', display:'flex' }}><Icon name="arrowRight" size={15} /></span>
          </div>
        ))}
      </div>

      <button onClick={signOut} style={{ width:'100%', padding:14, background:'var(--danger-bg)', border:'1px solid var(--danger-border)', borderRadius:12, color:'var(--danger)', fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
        Sign Out
      </button>
    </div>
  )
}
