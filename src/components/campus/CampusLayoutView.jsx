import { CAMPUS_LOCATIONS } from '../../data/constants'

export default function CampusLayoutView({ selectedRoom, currentLocation, searchResult, onLocationClick }) {
  const activeRoom = selectedRoom || searchResult || currentLocation

  return (
    <div style={{ position:'relative', minHeight:300, background:'linear-gradient(180deg, rgba(var(--sky-rgb), 0.12), rgba(var(--cream-rgb), 0.04))', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:18, overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:18, border:'1px dashed rgba(var(--cream-rgb), 0.14)', borderRadius:14 }} />
      <div style={{ position:'absolute', left:'11%', top:'12%', width:'24%', height:'20%', borderRadius:14, background:'rgba(var(--sky-rgb), 0.14)', border:'1px solid rgba(var(--sky-rgb), 0.28)' }} />
      <div style={{ position:'absolute', left:'40%', top:'10%', width:'18%', height:'24%', borderRadius:14, background:'rgba(var(--cream-rgb), 0.08)', border:'1px solid rgba(var(--cream-rgb), 0.16)' }} />
      <div style={{ position:'absolute', left:'64%', top:'12%', width:'22%', height:'24%', borderRadius:14, background:'rgba(var(--sky-deep-rgb), 0.14)', border:'1px solid rgba(var(--sky-deep-rgb), 0.24)' }} />
      <div style={{ position:'absolute', left:'16%', top:'46%', width:'16%', height:'18%', borderRadius:14, background:'rgba(var(--sky-rgb), 0.1)', border:'1px solid rgba(var(--sky-rgb), 0.22)' }} />
      <div style={{ position:'absolute', left:'38%', top:'46%', width:'20%', height:'18%', borderRadius:14, background:'rgba(var(--cream-rgb), 0.08)', border:'1px solid rgba(var(--cream-rgb), 0.16)' }} />
      <div style={{ position:'absolute', left:'66%', top:'48%', width:'18%', height:'18%', borderRadius:14, background:'rgba(var(--sky-deep-rgb), 0.12)', border:'1px solid rgba(var(--sky-deep-rgb), 0.24)' }} />
      <div style={{ position:'absolute', left:'12%', top:'78%', width:'72%', height:4, borderRadius:999, background:'rgba(var(--cream-rgb), 0.16)' }} />

      {Object.entries(CAMPUS_LOCATIONS).map(([name, details]) => {
        const isCurrent = name === currentLocation
        const isActive = name === activeRoom

        return (
          <button
            key={name}
            type="button"
            onClick={() => onLocationClick && onLocationClick(name, details)}
            style={{
              position:'absolute',
              left:details.x,
              top:details.y,
              transform:'translate(-50%, -50%)',
              background:isCurrent ? 'var(--gold)' : isActive ? 'var(--sky)' : 'var(--navy-mid)',
              color:isCurrent || isActive ? 'var(--navy)' : 'var(--gold-light)',
              border:isActive ? '2px solid var(--gold-light)' : '1px solid var(--border2)',
              borderRadius:999,
              padding:'5px 9px',
              fontSize:10,
              fontWeight:700,
              cursor:'pointer',
              boxShadow:isActive ? '0 0 0 4px rgba(var(--sky-rgb), 0.14)' : 'none',
              transition:'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!isCurrent && !isActive) {
                e.target.style.background = 'rgba(var(--sky-rgb), 0.3)'
                e.target.style.transform = 'translate(-50%, -50%) scale(1.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (!isCurrent && !isActive) {
                e.target.style.background = 'var(--navy-mid)'
                e.target.style.transform = 'translate(-50%, -50%) scale(1)'
              }
            }}
          >
            {name}
          </button>
        )
      })}
    </div>
  )
}
