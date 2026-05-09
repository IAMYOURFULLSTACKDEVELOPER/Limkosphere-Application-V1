import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Panel, FormInput, FormSelect, Btn } from '../../components/UI'
import { SEMESTERS } from '../../data/constants'

export default function AdminSettings() {
  const { showToast } = useApp()
  const [uni, setUni] = useState({ name:'Limkokwing University of Creative Technology', campus:'Sierra Leone Campus', year:'2024/2025', semester:'Semester 3' })
  const [scale, setScale] = useState({ A:'70-100', B:'60-69', C:'50-59', D:'40-49', F:'0-39' })
  const setU = k => e => setUni(p => ({ ...p, [k]: e.target.value }))
  const setS = k => e => setScale(p => ({ ...p, [k]: e.target.value }))

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18 }}>
        <Panel title="University Information">
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <FormInput label="University Name" value={uni.name} onChange={setU('name')} />
            <FormInput label="Campus" value={uni.campus} onChange={setU('campus')} />
            <FormInput label="Academic Year" value={uni.year} onChange={setU('year')} />
            <FormSelect label="Current Semester" value={uni.semester} onChange={setU('semester')} options={SEMESTERS} />
            <Btn onClick={() => showToast('University settings saved.')}>Save Changes</Btn>
          </div>
        </Panel>

        <Panel title="Grading Scale">
          <div style={{ fontSize:12, color:'var(--muted)', marginBottom:14 }}>Configure grade boundaries used across the platform</div>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {[['A','Excellent'],['B','Good'],['C','Average'],['D','Pass'],['F','Fail']].map(([g, label]) => (
              <FormInput key={g} label={`${g} — ${label}`} value={scale[g]} onChange={setS(g)} placeholder="e.g. 70-100" />
            ))}
            <Btn onClick={() => showToast('Grading scale updated.')}>Update Scale</Btn>
          </div>
        </Panel>

        <Panel title="Notification Settings" style={{ gridColumn:'1/-1' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14 }}>
            {['Assignment Due Reminders','Grade Release Alerts','New Material Notifications','AI Session Summaries','Timetable Changes','Admin Alerts'].map(label => (
              <div key={label} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'var(--surface2)', borderRadius:9, padding:'12px 14px' }}>
                <span style={{ fontSize:13 }}>{label}</span>
                <div onClick={() => showToast(`${label} toggled`)} style={{ width:36, height:20, background:'linear-gradient(135deg,var(--gold),var(--gold-dim))', borderRadius:20, cursor:'pointer', position:'relative' }}>
                  <div style={{ width:16, height:16, background:'white', borderRadius:'50%', position:'absolute', top:2, right:2 }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}
