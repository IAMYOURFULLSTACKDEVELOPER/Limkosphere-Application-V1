import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Panel, AdminTable, Badge, Btn, Modal, FormInput, FormSelect } from '../../components/UI'
import { LECTURERS } from '../../data/constants'

export default function AdminLecturers() {
  const { showToast } = useApp()
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name:'', dept:'FBMG', courses:'', materials:0, status:'Active' })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const rows = LECTURERS.map(l => [
    l.name,
    <Badge color="blue">{l.dept}</Badge>,
    l.courses,
    l.materials,
    <Badge color={l.status === 'Active' ? 'green' : 'muted'}>{l.status}</Badge>,
    <button style={{ background:'transparent', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 10px', color:'var(--muted)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}
      onClick={() => showToast(`${l.name}'s profile opened`)}>View</button>
  ])

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <Btn onClick={() => setShowAdd(true)}>+ Add Lecturer</Btn>
      </div>

      <Panel title="Lecturers">
        <AdminTable cols={['Name','Dept','Courses','Materials','Status','Actions']} rows={rows} />
      </Panel>

      {showAdd && (
        <Modal title="Add Lecturer" onClose={() => setShowAdd(false)}>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <FormInput label="Full Name" value={form.name} onChange={set('name')} placeholder="e.g. Dr. Smith" />
            <FormSelect label="Department" value={form.dept} onChange={set('dept')} options={['FBMG','FICT','FCMB','FDIT','FABE','FMMS','FHTM']} />
            <FormInput label="Courses (comma separated)" value={form.courses} onChange={set('courses')} placeholder="MGT101, MKT301" />
            <FormSelect label="Status" value={form.status} onChange={set('status')} options={['Active','On Leave','Inactive']} />
            <div style={{ display:'flex', gap:10 }}>
              <Btn onClick={() => { showToast('Lecturer added! Connect to backend to persist.'); setShowAdd(false) }}>Add Lecturer</Btn>
              <Btn variant="outline" onClick={() => setShowAdd(false)}>Cancel</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
