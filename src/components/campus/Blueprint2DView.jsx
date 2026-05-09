export default function Blueprint2DView({ onLocationClick }) {
  return (
    <div style={{ 
      position:'relative', 
      minHeight:400, 
      background:'linear-gradient(135deg, #1a1f2e 0%, #0f1419 100%)', 
      border:'2px solid #2a3f5f', 
      borderRadius:'var(--radius)', 
      padding:20, 
      overflow:'hidden',
      fontFamily:'monospace'
    }}>
      {/* Blueprint grid pattern */}
      <div style={{
        position:'absolute',
        inset:0,
        backgroundImage: `
          linear-gradient(rgba(74, 144, 226, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(74, 144, 226, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px',
        opacity: 0.3
      }} />

      {/* Blueprint title */}
      <div style={{
        position:'absolute',
        top:15,
        left:15,
        color:'#4a90e2',
        fontSize:14,
        fontWeight:'bold',
        letterSpacing:2,
        textTransform:'uppercase',
        opacity:0.8
      }}>
        Limkokwing University - Campus Blueprint
      </div>

      {/* Building outlines */}
      <button 
        onClick={() => onLocationClick && onLocationClick('A-201', { description: 'Block A - Main Academic Building' })}
        style={{ position:'absolute', left:'10%', top:'15%', width:'25%', height:'22%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>BLOCK A</div>
        <div style={{ position:'absolute', bottom:5, right:5, color:'#4a90e2', fontSize:8 }}>3 Floors</div>
      </button>

      <button 
        onClick={() => onLocationClick && onLocationClick('B-301', { description: 'Block B - Science & Technology' })}
        style={{ position:'absolute', left:'40%', top:'12%', width:'20%', height:'25%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>BLOCK B</div>
        <div style={{ position:'absolute', bottom:5, right:5, color:'#4a90e2', fontSize:8 }}>4 Floors</div>
      </button>

      <button 
        onClick={() => onLocationClick && onLocationClick('Library', { description: 'Main Library Building' })}
        style={{ position:'absolute', left:'65%', top:'15%', width:'23%', height:'23%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>LIBRARY</div>
        <div style={{ position:'absolute', bottom:5, right:5, color:'#4a90e2', fontSize:8 }}>2 Floors</div>
      </button>

      <button 
        onClick={() => onLocationClick && onLocationClick('Cafeteria', { description: 'Student Cafeteria' })}
        style={{ position:'absolute', left:'15%', top:'45%', width:'18%', height:'20%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>CAFETERIA</div>
      </button>

      <button 
        onClick={() => onLocationClick && onLocationClick('Tech Hub', { description: 'Technology Innovation Center' })}
        style={{ position:'absolute', left:'38%', top:'48%', width:'22%', height:'18%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>TECH HUB</div>
      </button>

      <button 
        onClick={() => onLocationClick && onLocationClick('Sports Complex', { description: 'Sports & Recreation Center' })}
        style={{ position:'absolute', left:'65%', top:'50%', width:'20%', height:'20%', border:'2px solid #4a90e2', background:'rgba(74, 144, 226, 0.05)', borderRadius:4, cursor:'pointer', transition:'all 0.2s ease' }}
        onMouseEnter={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.15)' }}
        onMouseLeave={(e) => { e.target.style.background = 'rgba(74, 144, 226, 0.05)' }}
      >
        <div style={{ position:'absolute', top:5, left:5, color:'#4a90e2', fontSize:10, fontWeight:'bold' }}>SPORTS COMPLEX</div>
      </button>

      {/* Pathways */}
      <div style={{ position:'absolute', left:'8%', top:'75%', width:'84%', height:3, background:'rgba(74, 144, 226, 0.3)', borderRadius:2 }} />
      <div style={{ position:'absolute', left:'22%', top:'25%', width:3, height:'50%', background:'rgba(74, 144, 226, 0.3)', borderRadius:2 }} />
      <div style={{ position:'absolute', left:'50%', top:'25%', width:3, height:'50%', background:'rgba(74, 144, 226, 0.3)', borderRadius:2 }} />
      <div style={{ position:'absolute', left:'75%', top:'25%', width:3, height:'50%', background:'rgba(74, 144, 226, 0.3)', borderRadius:2 }} />

      {/* Scale indicator */}
      <div style={{ position:'absolute', bottom:15, right:15, color:'#4a90e2', fontSize:10, opacity:0.7 }}>
        <div style={{ width:50, height:2, background:'#4a90e2', marginBottom:2 }} />
        <div>50 meters</div>
      </div>

      {/* Legend */}
      <div style={{ position:'absolute', bottom:15, left:15, color:'#4a90e2', fontSize:9, opacity:0.7 }}>
        <div style={{ marginBottom:3 }}>■ Academic Buildings</div>
        <div style={{ marginBottom:3 }}>■ Support Facilities</div>
        <div>■ Pathways</div>
      </div>
    </div>
  )
}
