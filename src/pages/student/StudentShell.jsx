import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Avatar } from '../../components/UI'
import { Icon } from '../../components/Icons'
import StudentHome from './StudentHome'
import StudentTimetable from './StudentTimetable'
import StudentNavigation from './StudentNavigation'
import StudentMaterials from './StudentMaterials'
import StudentAI from './StudentAI'
import StudentProfile from './StudentProfile'

const NAV = [
  { id:'home', icon:'home', label:'Home' },
  { id:'timetable', icon:'schedule', label:'Schedule' },
  { id:'navigation', icon:'navigation', label:'Navigation' },
  { id:'materials', icon:'materials', label:'Materials' },
  { id:'ai', icon:'ai', label:'AI Tutor' },
]

export default function StudentShell() {
  const { user, showToast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [pendingAITopic, setPendingAITopic] = useState(null)

  // Get current page from URL path
  const getCurrentPage = () => {
    const pathSegments = location.pathname.split('/')
    return pathSegments[pathSegments.length - 1] || 'home'
  }

  const page = getCurrentPage()

  const navigateToAI = (topic) => {
    setPendingAITopic(topic)
    navigate('/student/ai', { state: { topic } })
  }

  const navigateToPage = (pageId) => {
    navigate(`/student/${pageId}`)
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', maxWidth:480, margin:'0 auto', background:'var(--navy)' }}>
      {/* Topbar */}
      <div style={{ background:'var(--navy-deep)', borderBottom:'1px solid var(--border)', padding:'0 16px', height:56, display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, zIndex:10 }}>
        <span style={{ fontFamily:'Cinzel, serif', fontSize:17, color:'var(--text)', fontWeight:700 }}>LimkoSphere</span>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <button onClick={() => showToast('No new notifications')} style={{ width:34, height:34, background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative' }}>
            <Icon name="bell" size={17} />
            <span style={{ position:'absolute', top:6, right:6, width:6, height:6, background:'var(--danger)', borderRadius:'50%' }}></span>
          </button>
          <div onClick={() => navigateToPage('profile')} style={{ cursor:'pointer' }}>
            <Avatar name={user?.name} size={34} fontSize={13} />
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div style={{ flex:1, overflowY:'auto' }} className="fade-in">
        <Routes>
          <Route path="/" element={<StudentHome />} />
          <Route path="home" element={<StudentHome />} />
          <Route path="timetable" element={<StudentTimetable navigateToAI={navigateToAI} />} />
          <Route path="navigation" element={<StudentNavigation />} />
          <Route path="materials" element={<StudentMaterials navigateToAI={navigateToAI} />} />
          <Route path="ai" element={
            <StudentAI 
              pendingTopic={location.state?.topic || pendingAITopic} 
              clearTopic={() => setPendingAITopic(null)} 
            />
          } />
          <Route path="profile" element={<StudentProfile />} />
        </Routes>
      </div>

      {/* Bottom Nav */}
      <div style={{ background:'var(--navy-deep)', borderTop:'1px solid var(--border2)', display:'flex', flexShrink:0, paddingBottom:'env(safe-area-inset-bottom, 8px)' }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => navigateToPage(n.id)}
            style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:3, padding:'8px 0', background:'none', border:'none', cursor:'pointer' }}>
            <span style={{ display:'flex', alignItems:'center', justifyContent:'center', color: page === n.id ? 'var(--sky)' : 'var(--muted)', filter: page === n.id ? 'drop-shadow(0 0 6px rgba(143,171,212,0.4))' : 'none' }}>
              <Icon name={n.icon} size={18} />
            </span>
            <span style={{ fontSize:10, fontWeight:500, color: page === n.id ? 'var(--sky)' : 'var(--muted)', fontFamily:'inherit' }}>{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
