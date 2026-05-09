import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { StatCard, Panel, Badge, UploadZone, Btn, AdminTable } from '../../components/UI'

function getGrade(score) {
  if (score >= 70) return { letter:'A', color:'green' }
  if (score >= 60) return { letter:'B', color:'blue' }
  if (score >= 50) return { letter:'C', color:'gold' }
  if (score >= 40) return { letter:'D', color:'muted' }
  return { letter:'F', color:'red' }
}

export default function AdminGrading() {
  const { assignments, students, setAssignments, showToast } = useApp()
  const [scores, setScores] = useState(() =>
    Object.fromEntries(assignments.map(a => [a.id, a.score ?? 65]))
  )

  const update = (id, val) => setScores(p => ({ ...p, [id]: val }))

  const saveAll = () => {
    setAssignments(p => p.map(a => ({ ...a, score: scores[a.id], done: true })))
    showToast('All grades saved and students notified.')
  }

  const openSubmission = (assignment) => {
    if (!assignment.submission?.url || assignment.submission.url === '#') {
      showToast('No uploaded document available for this submission yet.')
      return
    }
    window.open(assignment.submission.url, '_blank', 'noopener,noreferrer')
  }

  const downloadSubmission = (assignment) => {
    if (!assignment.submission?.url || assignment.submission.url === '#') {
      showToast('No uploaded document available for this submission yet.')
      return
    }
    const link = document.createElement('a')
    link.href = assignment.submission.url
    link.download = assignment.submission.fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const submissionRows = assignments.map((assignment) => {
    const student = students.find((item) => item.id === assignment.submittedBy)
    return [
      student?.name || 'Unknown',
      student?.faculty || 'Unknown',
      student?.course || 'Unknown',
      `${assignment.category}: ${assignment.title}`,
      student?.id || assignment.submittedBy,
      assignment.submission
        ? (
          <div>
            <div style={{ fontSize:12, fontWeight:600 }}>{assignment.submission.fileName}</div>
            <div style={{ fontSize:11, color:'var(--muted)' }}>{assignment.submission.fileSize} · {assignment.submission.submittedAt}</div>
          </div>
        )
        : <span style={{ fontSize:11, color:'var(--muted)' }}>No submission yet</span>,
      <div style={{ display:'flex', gap:6 }}>
        <button onClick={() => openSubmission(assignment)} style={{ background:'transparent', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 10px', color:'var(--muted)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}>
          View
        </button>
        <button onClick={() => downloadSubmission(assignment)} style={{ background:'var(--surface-soft)', border:'1px solid var(--border2)', borderRadius:7, padding:'4px 10px', color:'var(--gold-light)', fontSize:11, cursor:'pointer', fontFamily:'inherit' }}>
          Download
        </button>
      </div>,
    ]
  })

  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:22 }}>
        <StatCard label="Pending Grades" value={assignments.filter(a => !a.done).length} />
        <StatCard label="Graded" value={assignments.filter(a => a.done).length} sub="▲ Good progress" subType="up" />
      </div>

      <Panel title="Assignment Grading">
        {assignments.map(a => {
          const st = students.find(s => s.id === a.submittedBy)
          const { letter, color } = getGrade(scores[a.id])
          const scoreColor = scores[a.id] >= 70 ? 'var(--success)' : scores[a.id] >= 40 ? 'var(--gold)' : 'var(--danger)'
          return (
            <div key={a.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'13px 0', borderBottom:'1px solid rgba(var(--cream-rgb), 0.06)' }}>
              <div style={{ flex:1.4, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{st?.name || 'Unknown'}</div>
                <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>{a.category} · {a.title} · {a.course}</div>
                <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>
                  {a.submission ? `Document: ${a.submission.fileName}` : 'No document uploaded yet'}
                </div>
              </div>
              <input
                type="range" min={0} max={100} step={1}
                value={scores[a.id]}
                onChange={e => update(a.id, +e.target.value)}
                style={{ flex:1 }}
              />
              <div style={{ width:44, textAlign:'right', fontWeight:700, fontSize:15, color: scoreColor }}>{scores[a.id]}</div>
              <Badge color={color}>{letter}</Badge>
            </div>
          )
        })}
        <div style={{ display:'flex', gap:10, marginTop:18 }}>
          <Btn onClick={saveAll}>Save All Grades</Btn>
          <Btn variant="outline" onClick={() => showToast('Feedback emails sent to all students!')}>Send Feedback</Btn>
        </div>
      </Panel>

      <Panel title="Lecturer Submission Review">
        <AdminTable
          cols={['Student Name','Faculty','Course','Assignment / Presentation','ID Number','Uploaded Document','Actions']}
          rows={submissionRows}
        />
      </Panel>

      <Panel title="Bulk Grade Upload">
        <p style={{ fontSize:13, color:'var(--muted)', marginBottom:16 }}>Upload a CSV with columns: Student ID, Assignment, Grade</p>
        <UploadZone
          label="Drop CSV file here or click to browse"
          sub="Accepts .csv, .xlsx"
          onFakeUpload={() => showToast('File picker opened — upload your grades CSV')}
        />
        <Btn onClick={() => showToast('Grades imported successfully for all students!')}>Import Grades</Btn>
      </Panel>
    </div>
  )
}
