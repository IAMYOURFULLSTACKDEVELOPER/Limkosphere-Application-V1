import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Panel, AdminTable, Btn, Modal, FormInput, FormSelect } from '../../components/UI'
import { TIMETABLE, DAYS } from '../../data/constants'

const ROOMS = ['A-101','A-105','A-201','B-102','B-201','B-203','B-301','C-201','C-301','Lab-2','Lab-3']

export default function AdminTimetable() {
  const { showToast } = useApp()
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ day:'Mon', time:'08:00', subject:'', lecturer:'', room:'A-101' })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const rows = Object.entries(TIMETABLE).flatMap(([day, slots]) =>
    slots.map(s => [
      day, s.time, s.subject, s.lecturer, s.room, 'Sem 3',
      <button style={{ background:'transparent', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 10px', color:'var(--muted)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}
        onClick={() => showToast(`Editing ${s.subject}`)}>Edit</button>
    ])
  )

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <Btn onClick={() => setShowAdd(true)}>+ Add Slot</Btn>
      </div>

      <Panel title="Weekly Timetable">
        <AdminTable cols={['Day','Time','Subject','Lecturer','Room','Semester','Actions']} rows={rows} />
      </Panel>

      {showAdd && (
        <Modal title="Add Class Slot" onClose={() => setShowAdd(false)}>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <FormSelect label="Day" value={form.day} onChange={set('day')} options={DAYS} />
              <FormInput label="Time (HH:MM)" value={form.time} onChange={set('time')} placeholder="08:00" />
            </div>
            <FormInput label="Subject" value={form.subject} onChange={set('subject')} placeholder="e.g. Business Law" />
            <FormInput label="Lecturer" value={form.lecturer} onChange={set('lecturer')} placeholder="e.g. Dr. Johnson" />
            <FormSelect label="Room" value={form.room} onChange={set('room')} options={ROOMS} />
            <div style={{ display:'flex', gap:10 }}>
              <Btn onClick={() => { showToast('Class slot added! Connect to backend to persist.'); setShowAdd(false) }}>Add Slot</Btn>
              <Btn variant="outline" onClick={() => setShowAdd(false)}>Cancel</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
