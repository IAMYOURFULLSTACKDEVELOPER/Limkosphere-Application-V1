import { useRef, useState } from 'react'
import { TIMETABLE, DAYS } from '../../data/constants'
import { useApp } from '../../context/AppContext'
import { Icon } from '../../components/Icons'
import { Badge, ProgressBar, TitleWithIcon } from '../../components/UI'

export default function StudentTimetable({ navigateToAI }) {
  const { assignments, submitAssignment, showToast } = useApp()
  const [day, setDay] = useState('Mon')
  const slots = TIMETABLE[day] || []
  const dayTasks = assignments.filter((a) => !a.done)
  const fileInputs = useRef({})

  const openUrl = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const createBriefUrl = (assignment) => {
    const blob = new Blob([assignment.briefContent], { type:'text/plain;charset=utf-8' })
    return URL.createObjectURL(blob)
  }

  const viewBrief = (assignment) => {
    const url = createBriefUrl(assignment)
    openUrl(url)
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const downloadBrief = (assignment) => {
    const url = createBriefUrl(assignment)
    const link = document.createElement('a')
    link.href = url
    link.download = assignment.briefFileName || `${assignment.title}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const downloadSubmission = (assignment) => {
    if (!assignment.submission?.url) return
    const link = document.createElement('a')
    link.href = assignment.submission.url
    link.download = assignment.submission.fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleFileChange = (assignmentId, event) => {
    const file = event.target.files?.[0]
    if (!file) return
    submitAssignment(assignmentId, file)
    showToast('Assignment or presentation submitted successfully.')
    event.target.value = ''
  }

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <TitleWithIcon icon="schedule" style={{ marginBottom:16 }}>Weekly Timetable</TitleWithIcon>
      <div style={{ display:'flex', gap:8, overflowX:'auto', paddingBottom:12, scrollbarWidth:'none' }}>
        {DAYS.map(d => (
          <button key={d} onClick={() => setDay(d)} style={{ flexShrink:0, padding:'7px 16px', borderRadius:9, border:'1px solid', borderColor: day===d ? 'var(--gold)' : 'var(--border2)', background: day===d ? 'var(--gold)' : 'var(--surface)', color: day===d ? 'var(--navy)' : 'var(--muted)', fontSize:13, fontWeight: day===d ? 700 : 400, cursor:'pointer', fontFamily:'inherit' }}>
            {d}
          </button>
        ))}
      </div>
      {slots.length ? slots.map((c, i) => (
        <div key={i} style={{ display:'flex', gap:12, marginBottom:14 }}>
          <div style={{ width:48, flexShrink:0, fontSize:11, color:'var(--muted)', paddingTop:14, textAlign:'right' }}>{c.time}</div>
          <div style={{ flex:1, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'13px 15px' }}>
            <div style={{ fontSize:14, fontWeight:600 }}>{c.subject}</div>
            <div style={{ fontSize:12, color:'var(--muted)', marginTop:3, display:'flex', alignItems:'center', gap:6 }}>
              <Icon name="lecturer" size={13} />
              <span>{c.lecturer}</span>
            </div>
            <span style={{ fontSize:11, background:'rgba(var(--sky-rgb), 0.16)', color:'var(--gold-light)', padding:'3px 8px', borderRadius:6, display:'inline-flex', alignItems:'center', gap:5, marginTop:7 }}>
              <Icon name="room" size={12} />
              <span>{c.room}</span>
            </span>
          </div>
        </div>
      )) : (
        <div style={{ textAlign:'center', padding:'40px 0', color:'var(--muted)', fontSize:13 }}>No classes on {day}.</div>
      )}

      <div style={{ height:1, background:'var(--border2)', margin:'18px 0 16px' }} />
      <TitleWithIcon icon="tasks" style={{ marginBottom:16 }}>Assignments and Presentations</TitleWithIcon>
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        <Badge color="gold">All ({assignments.length})</Badge>
        <Badge color="blue">Pending ({dayTasks.length})</Badge>
        <Badge color="green">Done ({assignments.filter((a) => a.done).length})</Badge>
      </div>
      {assignments.map((a) => {
        const pColor = a.priority === 'high' ? 'var(--danger)' : a.priority === 'med' ? 'var(--gold)' : 'var(--success)'
        return (
          <div key={a.id} style={{ background:'var(--surface)', borderLeft:`3px solid ${a.done ? 'var(--success)' : pColor}`, borderRadius:'var(--radius)', padding:'13px 15px', marginBottom:10, opacity:a.done ? 0.75 : 1 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div style={{ fontSize:13, fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                {a.done && <Icon name="check" size={14} style={{ color:'var(--success)' }} />}
                <span>{a.title}</span>
              </div>
              <Badge color={a.priority === 'high' ? 'red' : a.priority === 'med' ? 'gold' : 'green'}>
                {a.priority.toUpperCase()}
              </Badge>
            </div>
            <div style={{ fontSize:11, color:'var(--muted)', marginTop:4 }}>{a.category} · {a.course}</div>
            <div style={{ fontSize:11, color:'var(--muted)', marginTop:6, display:'flex', alignItems:'center', gap:6 }}>
              <Icon name="calendar" size={13} />
              <span>Due: {a.due}</span>
            </div>
            {a.submission && (
              <div style={{ marginTop:8, fontSize:11, color:'var(--muted)' }}>
                Submitted file: {a.submission.fileName} · {a.submission.fileSize} · {a.submission.submittedAt}
              </div>
            )}
            <div style={{ marginTop:10 }}>
              <ProgressBar value={a.progress} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginTop:10 }}>
              <button onClick={() => viewBrief(a)} style={{ padding:'8px 0', background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                View {a.category}
              </button>
              <button onClick={() => downloadBrief(a)} style={{ padding:'8px 0', background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                Download {a.category}
              </button>
              <button onClick={() => fileInputs.current[a.id]?.click()} style={{ padding:'8px 0', background:'var(--success-bg)', border:'1px solid var(--success-border)', borderRadius:8, color:'var(--success)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                {a.submission ? 'Replace Submission' : 'Upload / Submit'}
              </button>
              <button onClick={() => navigateToAI?.(a.title)} style={{ padding:'8px 0', background:'rgba(var(--sky-deep-rgb), 0.18)', border:'1px solid rgba(var(--sky-deep-rgb), 0.32)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
                  <Icon name="ai" size={14} />
                  <span>Get Help</span>
                </span>
              </button>
              {a.submission && (
                <>
                  <button onClick={() => openUrl(a.submission.url)} style={{ padding:'8px 0', background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                    View Submission
                  </button>
                  <button onClick={() => downloadSubmission(a)} style={{ padding:'8px 0', background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:8, color:'var(--gold-light)', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
                    Download Submission
                  </button>
                </>
              )}
            </div>
            <input
              ref={(node) => { fileInputs.current[a.id] = node }}
              type="file"
              style={{ display:'none' }}
              onChange={(event) => handleFileChange(a.id, event)}
            />
          </div>
        )
      })}
    </div>
  )
}
