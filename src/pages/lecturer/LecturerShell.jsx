import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'
import AdminOverview from '../admin/AdminOverview'
import AdminGrading from '../admin/AdminGrading'
import AdminMaterials from '../admin/AdminMaterials'
import AdminTimetable from '../admin/AdminTimetable'
import LecturerProfile from './LecturerProfile'

const NAV = [
  { id:'overview', icon:'overview', label:'Overview' },
  { id:'grading', icon:'grading', label:'Grading' },
  { id:'materials', icon:'materials', label:'Materials' },
  { id:'timetable', icon:'schedule', label:'Timetable' },
  { id:'profile', icon:'lecturer', label:'Profile' },
]

const PAGE_TITLES = {
  overview:'Lecturer Overview',
  grading:'Assignment Grading',
  materials:'Course Materials',
  timetable:'Teaching Timetable',
  profile:'Lecturer Profile',
}

export default function LecturerShell() {
  const { user, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  // Get current page from URL path
  const getCurrentPage = () => {
    const pathSegments = location.pathname.split('/')
    return pathSegments[pathSegments.length - 1] || 'overview'
  }

  const page = getCurrentPage()

  const navigateToPage = (pageId) => {
    navigate(`/lecturer/${pageId}`)
  }

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <div style={{ width:228, background:'var(--navy-deep)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', flexShrink:0, overflowY:'auto' }}>
        <div style={{ padding:'18px 16px 16px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, overflow:'hidden', flexShrink:0, border:'1px solid var(--border2)', background:'var(--surface-soft)' }}>
              <img src="/limkosphere-logo.png" alt="LimkoSphere logo" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
            <div>
              <div style={{ fontFamily:'Cinzel, serif', fontSize:14, color:'var(--text)', letterSpacing:1 }}>LimkoSphere</div>
              <div style={{ fontSize:10, color:'var(--muted)', letterSpacing:2, textTransform:'uppercase' }}>Lecturer Portal</div>
            </div>
          </div>
        </div>

        <div style={{ padding:'14px 16px 6px', fontSize:10, color:'rgba(var(--cream-rgb), 0.38)', textTransform:'uppercase', letterSpacing:2 }}>Workspace</div>
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => navigateToPage(item.id)}
            style={{
              display:'flex',
              alignItems:'center',
              gap:10,
              padding:'10px 16px',
              cursor:'pointer',
              borderRadius:8,
              margin:'2px 8px',
              width:'calc(100% - 16px)',
              textAlign:'left',
              background: page===item.id ? 'rgba(var(--sky-rgb), 0.18)' : 'none',
              border:'none',
              color: page===item.id ? 'var(--sky)' : 'var(--muted)',
              fontSize:13,
              fontFamily:'inherit',
              transition:'all 0.2s',
            }}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
          </button>
        ))}

        <div style={{ marginTop:'auto', padding:16, borderTop:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
            <Avatar name={user?.name || 'Lecturer'} size={34} fontSize={13} />
            <div>
              <div style={{ fontSize:13, fontWeight:600 }}>{user?.name}</div>
              <div style={{ fontSize:11, color:'var(--muted)' }}>{user?.faculty || 'Lecturer'}</div>
            </div>
          </div>
          <button onClick={() => showToast('Use the profile tab to review your lecturer account details')} style={{ width:'100%', padding:'8px 0', background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
            Workspace Help
          </button>
        </div>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        <div style={{ background:'var(--navy-deep)', borderBottom:'1px solid var(--border)', padding:'0 24px', height:56, display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
          <span style={{ fontFamily:'Cinzel, serif', fontSize:15, color:'var(--text)' }}>{PAGE_TITLES[page]}</span>
          <button onClick={() => showToast('Use grading, materials, and timetable tabs to manage your teaching flow')} style={{ background:'linear-gradient(135deg,var(--sky),var(--sky-deep))', color:'var(--gold-light)', border:'none', borderRadius:9, padding:'8px 16px', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
            Lecturer Tools
          </button>
        </div>

        <div style={{ flex:1, overflowY:'auto', padding:24 }} className="fade-in">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="overview" element={<AdminOverview />} />
            <Route path="grading" element={<AdminGrading />} />
            <Route path="materials" element={<AdminMaterials />} />
            <Route path="timetable" element={<AdminTimetable />} />
            <Route path="profile" element={<LecturerProfile />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
