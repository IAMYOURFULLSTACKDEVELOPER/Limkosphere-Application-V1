import { useEffect, useRef } from 'react'
import { StatCard, Panel } from '../../components/UI'
import { Chart, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js'

Chart.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler)

function ChartBox({ id, setup, height = 220 }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const chart = new Chart(ref.current, setup)
    return () => chart.destroy()
  }, [])
  return (
    <div style={{ position:'relative', height }}>
      <canvas ref={ref} role="img" aria-label={`${id} chart`} />
    </div>
  )
}

const TICK = { color:'rgba(239,236,227,0.52)', font:{ size:11 } }
const GRID = { color:'rgba(239,236,227,0.06)' }
const GRADE_COLORS = ['#EFECE3', '#8FABD4', '#4A70A9', '#6E7C95', '#D18F8F']
const FACULTY_COLORS = ['#8FABD4', '#4A70A9', '#EFECE3', '#D18F8F']

export default function AdminAnalytics() {
  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:22 }}>
        <StatCard label="Submissions This Week" value="142" sub="▲ 18%" subType="up" />
        <StatCard label="Pass Rate" value="87%" sub="▲ 2%" subType="up" />
        <StatCard label="Active Courses" value="24" />
        <StatCard label="AI Queries / Day" value="308" sub="▲ 41%" subType="up" />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginBottom:18 }}>
        <Panel title="Grade Distribution">
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:12, fontSize:12, color:'var(--muted)' }}>
            {GRADE_COLORS.map((c, i) => (
              <span key={['A','B','C','D','F'][i]} style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }} />{['A','B','C','D','F'][i]}
              </span>
            ))}
          </div>
          <ChartBox id="grades" height={210} setup={{
            type:'bar',
            data:{ labels:['A','B','C','D','F'], datasets:[{ data:[342,418,287,156,81], backgroundColor:GRADE_COLORS, borderRadius:5 }] },
            options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ grid:GRID, ticks:TICK }, y:{ grid:GRID, ticks:TICK } } }
          }} />
        </Panel>

        <Panel title="Enrollment by Faculty">
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:12, fontSize:12, color:'var(--muted)' }}>
            {FACULTY_COLORS.map((c, i) => (
              <span key={['FBMG','FICT','FCMB','FDIT'][i]} style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }} />{['FBMG','FICT','FCMB','FDIT'][i]}
              </span>
            ))}
          </div>
          <ChartBox id="faculty" height={200} setup={{
            type:'doughnut',
            data:{ labels:['FBMG','FICT','FCMB','FDIT'], datasets:[{ data:[480,310,260,234], backgroundColor:FACULTY_COLORS, borderWidth:0, hoverOffset:6 }] },
            options:{ responsive:true, maintainAspectRatio:false, cutout:'65%', plugins:{ legend:{ display:false } } }
          }} />
        </Panel>
      </div>

      <Panel title="Monthly Submissions Trend">
        <div style={{ display:'flex', gap:14, marginBottom:12, fontSize:12, color:'var(--muted)' }}>
          <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, borderRadius:2, background:'var(--gold)', display:'inline-block' }} />Submissions</span>
          <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:24, height:2, background:'var(--sky)', display:'inline-block' }} />Graded</span>
        </div>
        <ChartBox id="trend" height={220} setup={{
          type:'line',
          data:{ labels:['Nov','Dec','Jan','Feb','Mar','Apr'], datasets:[
            { label:'Submissions', data:[98,65,142,178,156,203], borderColor:'#EFECE3', backgroundColor:'rgba(239,236,227,0.08)', tension:0.4, fill:true, pointBackgroundColor:'#EFECE3', pointRadius:3 },
            { label:'Graded', data:[80,58,110,145,140,178], borderColor:'#8FABD4', backgroundColor:'rgba(143,171,212,0.08)', tension:0.4, fill:true, pointBackgroundColor:'#8FABD4', pointRadius:3, borderDash:[5,3] },
          ]},
          options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ grid:GRID, ticks:TICK }, y:{ grid:GRID, ticks:TICK } } }
        }} />
      </Panel>
    </div>
  )
}
