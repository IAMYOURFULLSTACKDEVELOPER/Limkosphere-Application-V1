export default function AuthLogo({ sub = "Your Limkokwing University Student Companion, Here to help you with everything you'll need." }) {
  return (
    <div style={{ textAlign:'center', marginBottom:32, marginTop:20 }}>
      <div style={{ width:88, height:88, margin:'0 auto 16px', borderRadius:24, overflow:'hidden', boxShadow:'var(--shadow)', border:'1px solid var(--border2)', background:'var(--surface-soft)' }}>
        <img src="/limkosphere-logo.png" alt="LimkoSphere logo" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
      </div>
      <div style={{ fontFamily:'Cinzel, serif', fontSize:28, fontWeight:700, color:'var(--text)', letterSpacing:2 }}>LimkoSphere</div>
      <div style={{ fontSize:12, color:'var(--muted)', letterSpacing:0.4, textTransform:'none', marginTop:8, maxWidth:420, lineHeight:1.5 }}>{sub}</div>
    </div>
  )
}
