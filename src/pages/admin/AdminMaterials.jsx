import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Panel, AdminTable, Badge, UploadZone, FormInput, FormSelect, Btn } from '../../components/UI'
import { SEMESTERS } from '../../data/constants'

const COURSES = ['MGT101','FIN201','MKT301','HRM202','GLB102','LAW102']
const TYPES = ['Lecture Notes','Past Papers','Slides','Resources','Assignment Brief']

export default function AdminMaterials() {
  const { materials, addMaterial, removeMaterial, showToast } = useApp()
  const [f, setF] = useState({ title:'', course:'MGT101', semester:'Semester 3', type:'Lecture Notes', desc:'' })
  const set = k => e => setF(p => ({ ...p, [k]: e.target.value }))

  const upload = () => {
    if (!f.title.trim()) { showToast('Please enter a material title'); return }
    addMaterial({ name: f.title, course: f.course, type:'pdf', size:'—', uploaded:'Today', by:'Admin' })
    showToast('Material uploaded and published to students.')
    setF(p => ({ ...p, title:'', desc:'' }))
  }

  const tableRows = materials.map(m => [
    m.name.length > 36 ? m.name.slice(0, 36) + '…' : m.name,
    m.course,
    <Badge color="blue">{m.type?.toUpperCase()}</Badge>,
    m.by,
    m.uploaded,
    <div style={{ display:'flex', gap:6 }}>
      <button style={{ background:'transparent', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 10px', color:'var(--muted)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}
        onClick={() => showToast('File preview opened')}>View</button>
      <button style={{ background:'var(--danger-bg)', border:'1px solid var(--danger-border)', borderRadius:7, padding:'4px 10px', color:'var(--danger)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}
        onClick={() => { removeMaterial(m.id); showToast('Material removed') }}>Del</button>
    </div>
  ])

  return (
    <div>
      <Panel title="Upload Course Material">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <FormInput label="Material Title" value={f.title} onChange={set('title')} placeholder="e.g. Week 5 Lecture Notes" />
          <FormSelect label="Course" value={f.course} onChange={set('course')} options={COURSES} />
          <FormSelect label="Semester" value={f.semester} onChange={set('semester')} options={SEMESTERS} />
          <FormSelect label="Material Type" value={f.type} onChange={set('type')} options={TYPES} />
          <div style={{ gridColumn:'1/-1', display:'flex', flexDirection:'column', gap:5 }}>
            <label style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'1.2px', color:'var(--muted)', fontWeight:600 }}>Description</label>
            <textarea
              value={f.desc} onChange={set('desc')} placeholder="Brief description of this material..."
              style={{ width:'100%', background:'var(--input-bg)', border:'1px solid var(--input-border)', borderRadius:9, padding:'11px 14px', color:'var(--text)', fontSize:14, fontFamily:'inherit', outline:'none', resize:'vertical', minHeight:70 }}
            />
          </div>
        </div>
        <UploadZone onFakeUpload={() => showToast('File picker opened')} style={{ marginTop:16 }} />
        <div style={{ display:'flex', gap:10 }}>
          <Btn onClick={upload}>Upload Material</Btn>
          <Btn variant="outline" onClick={() => showToast('Saved as draft')}>Save Draft</Btn>
        </div>
      </Panel>

      <Panel title="Uploaded Materials">
        <AdminTable
          cols={['Title','Course','Type','Uploaded By','Date','Actions']}
          rows={tableRows}
        />
      </Panel>
    </div>
  )
}
