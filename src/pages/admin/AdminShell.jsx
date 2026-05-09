import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'
import AdminOverview from './AdminOverview'
import AdminAnalytics from './AdminAnalytics'
import AdminGrading from './AdminGrading'
import AdminMaterials from './AdminMaterials'
import AdminTimetable from './AdminTimetable'
import AdminStudents from './AdminStudents'
import AdminLecturers from './AdminLecturers'
import AdminSettings from './AdminSettings'

const NAV_GROUPS = [
  { label: 'Main', items: [
    { id:'overview', icon:'overview', label:'Overview' },
    { id:'analytics', icon:'analytics', label:'Analytics' },
  ]},
  { label: 'Academic', items: [
    { id:'grading', icon:'grading', label:'Grading', badge: true },
    { id:'materials', icon:'materials', label:'Materials' },
    { id:'timetable', icon:'schedule', label:'Timetable' },
  ]},
  { label: 'People', items: [
    { id:'students', icon:'students', label:'Students' },
    { id:'lecturers', icon:'lecturers', label:'Lecturers' },
  ]},
  { label: 'System', items: [
    { id:'settings', icon:'settings', label:'Settings' },
  ]},
]

const PAGE_TITLES = {
  overview:'Overview', analytics:'Analytics', grading:'Assignment Grading',
  materials:'Course Materials', timetable:'Timetable',
  students:'Student Management', lecturers:'Lecturers', settings:'Settings',
}

export default function AdminShell() {
  const { user, signOut, assignments, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const pending = assignments.filter(a => !a.done).length

  // Get current page from URL path
  const getCurrentPage = () => {
    const pathSegments = location.pathname.split('/')
    return pathSegments[pathSegments.length - 1] || 'overview'
  }

  const page = getCurrentPage()

  const navigateToPage = (pageId) => {
    navigate(`/admin/${pageId}`)
  }

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      {/* Sidebar */}
      <div style={{ width:220, background:'var(--navy-deep)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', flexShrink:0, overflowY:'auto' }}>
        {/* Logo */}
        <div style={{ padding:'18px 16px 16px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, overflow:'hidden', flexShrink:0, border:'1px solid var(--border2)', background:'var(--surface-soft)' }}>
              <img src="/limkosphere-logo.png" alt="LimkoSphere logo" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
            <div>
              <div style={{ fontFamily:'Cinzel, serif', fontSize:14, color:'var(--text)', letterSpacing:1 }}>LimkoSphere</div>
              <div style={{ fontSize:10, color:'var(--muted)', letterSpacing:2, textTransform:'uppercase' }}>Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav groups */}
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            <div style={{ padding:'14px 16px 6px', fontSize:10, color:'rgba(var(--cream-rgb), 0.38)', textTransform:'uppercase', letterSpacing:2 }}>{group.label}</div>
            {group.items.map(n => (
              <button key={n.id} onClick={() => navigateToPage(n.id)} style={{
                display:'flex', alignItems:'center', gap:9, padding:'9px 16px', cursor:'pointer',
                borderRadius:8, margin:'2px 8px', width:'calc(100% - 16px)', textAlign:'left',
                background: page===n.id ? 'rgba(var(--sky-rgb), 0.18)' : 'none',
                border:'none', color: page===n.id ? 'var(--sky)' : 'var(--muted)',
                fontSize:13, fontFamily:'inherit', transition:'all 0.2s',
              }}>
                <span style={{ width:18, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={n.icon} size={16} />
                </span>
                <span style={{ flex:1 }}>{n.label}</span>
                {n.badge && pending > 0 && (
                  <span style={{ background:'var(--sky)', color:'var(--navy)', fontSize:10, fontWeight:700, padding:'2px 6px', borderRadius:20 }}>{pending}</span>
                )}
              </button>
            ))}
          </div>
        ))}

        {/* Bottom user */}
        <div style={{ marginTop:'auto', padding:16, borderTop:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
            <Avatar name={user?.name || 'Admin'} size={34} fontSize={13} />
            <div>
              <div style={{ fontSize:13, fontWeight:600 }}>{user?.name}</div>
              <div style={{ fontSize:11, color:'var(--muted)' }}>Super Admin</div>
            </div>
          </div>
          <button onClick={signOut} style={{ width:'100%', padding:'8px 0', background:'var(--danger-bg)', border:'1px solid var(--danger-border)', borderRadius:8, color:'var(--danger)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
            Sign Out
          </button>
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        {/* Topbar */}
        <div style={{ background:'var(--navy-deep)', borderBottom:'1px solid var(--border)', padding:'0 24px', height:56, display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
          <span style={{ fontFamily:'Cinzel, serif', fontSize:15, color:'var(--text)' }}>{PAGE_TITLES[page]}</span>
          <div style={{ display:'flex', gap:10, alignItems:'center' }}>
            <button onClick={() => showToast('Quick Add: use the sidebar to navigate to Grading, Materials or Students')} style={{ background:'linear-gradient(135deg,var(--sky),var(--sky-deep))', color:'var(--gold-light)', border:'none', borderRadius:9, padding:'8px 16px', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
              + Quick Add
            </button>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex:1, overflowY:'auto', padding:24 }} className="fade-in">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="overview" element={<AdminOverview />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="grading" element={<AdminGrading />} />
            <Route path="materials" element={<AdminMaterials />} />
            <Route path="timetable" element={<AdminTimetable />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="lecturers" element={<AdminLecturers />} />
            <Route path="settings" element={<AdminSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
