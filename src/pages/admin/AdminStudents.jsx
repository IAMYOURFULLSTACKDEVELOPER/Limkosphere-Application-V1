import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { StatCard, Panel, AdminTable, Badge, Modal, Btn, FormInput, FormSelect } from '../../components/UI'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'
import { FACULTIES, SEMESTERS } from '../../data/constants'
import { getGpaColor } from '../../utils/helpers'

const FACULTY_SHORT = { 'Faculty of Business Management & Globalization':'FBMG', 'Faculty of Communication, Media & Broadcasting':'FCMB', 'Faculty of Architecture & Built Environment':'FABE', 'Faculty of Design, Innovation & Technology':'FDIT', 'Faculty of Information & Communication Technology':'FICT', 'Faculty of Modern Music & Sound':'FMMS', 'Faculty of Hospitality & Tourism Management':'FHTM' }

export default function AdminStudents() {
  const { students, addStudent, removeStudent, showToast } = useApp()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ id:'', name:'', dob:'', faculty:'', course:'', semester:'', email:'', gpa:3.0, status:'Active' })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const filtered = students.filter(s =>
    !search || (s.name + s.id + s.course + s.faculty).toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.name || !form.email || !form.id) { showToast('Name, email and ID are required'); return }
    addStudent({ ...form, gpa: parseFloat(form.gpa) })
    showToast('Student added successfully.')
    setShowAdd(false)
    setForm({ id:'', name:'', dob:'', faculty:'', course:'', semester:'', email:'', gpa:3.0, status:'Active' })
  }

  const rows = filtered.map(s => [
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <Avatar name={s.name} size={28} fontSize={10} />
      <span style={{ fontSize:13, fontWeight:500 }}>{s.name}</span>
    </div>,
    <span style={{ fontSize:11, color:'var(--muted)' }}>{s.id}</span>,
    <Badge color="blue">{FACULTY_SHORT[s.faculty] || 'N/A'}</Badge>,
    s.course,
    s.semester,
    <span style={{ fontWeight:700, color: getGpaColor(s.gpa) }}>{s.gpa.toFixed(1)}</span>,
    <Badge color={s.status==='Active' ? 'green' : s.status==='At Risk' ? 'red' : 'muted'}>{s.status}</Badge>,
    <div style={{ display:'flex', gap:5 }}>
      <button style={{ background:'transparent', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 9px', color:'var(--muted)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }} onClick={() => setSelected(s)}>View</button>
      <button style={{ background:'var(--danger-bg)', border:'1px solid var(--danger-border)', borderRadius:7, padding:'4px 9px', color:'var(--danger)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }} onClick={() => { removeStudent(s.id); showToast('Student removed') }}>Del</button>
    </div>
  ])

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
        <StatCard label="Total Students" value={students.length} />
        <StatCard label="Active" value={students.filter(s => s.status==='Active').length} sub="▲ 85%" subType="up" />
        <StatCard label="At Risk" value={students.filter(s => s.status==='At Risk').length} sub="GPA below 2.0" subType="down" />
        <StatCard label="Avg GPA" value={(students.reduce((a,b) => a+b.gpa, 0)/students.length).toFixed(1)} />
      </div>

      <Panel title="Student Management">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14, gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:9, padding:'8px 14px', flex:1, maxWidth:360 }}>
            <span style={{ display:'flex', color:'var(--sky)' }}><Icon name="search" size={14} /></span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, ID, course…"
              style={{ background:'none', border:'none', outline:'none', color:'var(--text)', fontSize:13, fontFamily:'inherit', flex:1 }} />
          </div>
          <Btn onClick={() => setShowAdd(true)} small>+ Add Student</Btn>
        </div>
        <AdminTable cols={['Name','ID','Faculty','Course','Semester','GPA','Status','Actions']} rows={rows} />
      </Panel>

      {/* Student detail modal */}
      {selected && (
        <Modal title="Student Profile" onClose={() => setSelected(null)}>
          <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
            <Avatar name={selected.name} size={52} fontSize={18} />
            <div>
              <div style={{ fontSize:16, fontWeight:600 }}>{selected.name}</div>
              <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>{selected.id}</div>
            </div>
          </div>
          {[['Faculty',selected.faculty],['Course',selected.course],['Semester',selected.semester],['GPA',<span style={{ color: getGpaColor(selected.gpa) }}>{selected.gpa.toFixed(1)} / 4.0</span>],['Email',selected.email],['Date of Birth',selected.dob||'N/A'],['Status',<Badge color={selected.status==='Active'?'green':selected.status==='At Risk'?'red':'muted'}>{selected.status}</Badge>]].map(([l,v]) => (
            <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:'1px solid rgba(var(--cream-rgb), 0.06)', fontSize:13 }}>
              <span style={{ color:'var(--muted)' }}>{l}</span>
              <span style={{ fontWeight:500, textAlign:'right', maxWidth:'55%' }}>{v}</span>
            </div>
          ))}
          <div style={{ display:'flex', gap:10, marginTop:18 }}>
            <Btn onClick={() => { showToast(`Message sent to ${selected.name}`); setSelected(null) }} style={{ flex:1 }}>Send Message</Btn>
            <Btn variant="outline" onClick={() => { showToast('Transcript generated!'); setSelected(null) }} style={{ flex:1 }}>Transcript</Btn>
          </div>
        </Modal>
      )}

      {/* Add student modal */}
      {showAdd && (
        <Modal title="Add New Student" onClose={() => setShowAdd(false)}>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <FormInput label="Full Name" value={form.name} onChange={set('name')} placeholder="Full name" />
              <FormInput label="Limkokwing ID" value={form.id} onChange={set('id')} placeholder="LUC-XXXXX" />
              <FormInput label="Date of Birth" type="date" value={form.dob} onChange={set('dob')} />
              <FormInput label="Email" type="email" value={form.email} onChange={set('email')} placeholder="student@limkokwing.edu.sl" />
            </div>
            <FormSelect label="Faculty" value={form.faculty} onChange={set('faculty')} options={[{ value:'', label:'Select Faculty' }, ...FACULTIES.map(x => ({ value:x, label:x }))]} />
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <FormInput label="Course" value={form.course} onChange={set('course')} placeholder="e.g. BBA" />
              <FormSelect label="Semester" value={form.semester} onChange={set('semester')} options={[{ value:'', label:'Select' }, ...SEMESTERS.map(x => ({ value:x, label:x }))]} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <FormInput label="GPA" type="number" value={form.gpa} onChange={set('gpa')} placeholder="0.0–4.0" />
              <FormSelect label="Status" value={form.status} onChange={set('status')} options={['Active','Inactive','At Risk']} />
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <Btn onClick={handleAdd}>Add Student</Btn>
              <Btn variant="outline" onClick={() => setShowAdd(false)}>Cancel</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
