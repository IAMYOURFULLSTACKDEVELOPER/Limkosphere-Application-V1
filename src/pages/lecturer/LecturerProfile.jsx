import { useApp } from '../../context/AppContext'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'

const rowsConfig = [
  { icon:'faculty', label:'Faculty', key:'faculty', fallback:'Faculty not set' },
  { icon:'materials', label:'Modules', key:'modules', fallback:'Modules not set' },
  { icon:'email', label:'Email', key:'email', fallback:'' },
  { icon:'phone', label:'Telephone', key:'phone', fallback:'Not set' },
  { icon:'address', label:'Address', key:'address', fallback:'Not set' },
  { icon:'birthday', label:'Date of Birth', key:'dob', fallback:'Not set' },
]

export default function LecturerProfile() {
  const { user, signOut, showToast } = useApp()

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <div style={{ textAlign:'center', padding:'16px 0 20px' }}>
        <div style={{ display:'flex', justifyContent:'center', marginBottom:14 }}>
          <Avatar name={user?.name} size={76} fontSize={26} />
        </div>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20 }}>{user?.name}</div>
        <div style={{ fontSize:12, color:'var(--gold-light)', marginTop:4, letterSpacing:1 }}>Lecturer</div>
      </div>

      {rowsConfig.map(({ icon, label, key, fallback }) => (
        <div key={label} style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'14px 16px', marginBottom:10, display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'var(--surface2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--sky)' }}>
            <Icon name={icon} size={18} />
          </div>
          <div>
            <div style={{ fontSize:11, color:'var(--muted)' }}>{label}</div>
            <div style={{ fontSize:13, marginTop:2, wordBreak:'break-word' }}>{user?.[key] || fallback}</div>
          </div>
        </div>
      ))}

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'6px 0', marginBottom:16, marginTop:4 }}>
        {[
          ['bell', 'Notifications'],
          ['lock', 'Privacy & Security'],
          ['help', 'Help & Support'],
        ].map(([icon, label]) => (
          <div key={label} onClick={() => showToast(`${label} coming soon`)} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', cursor:'pointer', borderBottom:'1px solid rgba(var(--cream-rgb), 0.06)' }}>
            <Icon name={icon} size={18} style={{ color:'var(--sky)' }} />
            <span style={{ fontSize:14, fontWeight:500 }}>{label}</span>
            <Icon name="arrowRight" size={16} style={{ marginLeft:'auto', color:'var(--muted)' }} />
          </div>
        ))}
      </div>

      <button onClick={signOut} style={{ width:'100%', padding:14, background:'var(--danger-bg)', border:'1px solid var(--danger-border)', borderRadius:12, color:'var(--danger)', fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
        Sign Out
      </button>
    </div>
  )
}
