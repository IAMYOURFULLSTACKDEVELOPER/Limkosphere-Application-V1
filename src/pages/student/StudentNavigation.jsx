import { useMemo, useState } from 'react'
import { useApp } from '../../context/AppContext'
import { CAMPUS_LOCATIONS, DEFAULT_CURRENT_LOCATION, TIMETABLE } from '../../data/constants'
import { getTodayKey } from '../../utils/helpers'
import { Icon } from '../../components/Icons'
import { FormInput, TitleWithIcon } from '../../components/UI'
import CampusLayoutView from '../../components/campus/CampusLayoutView'
import Blueprint2DView from '../../components/campus/Blueprint2DView'
import Model3DView from '../../components/campus/Model3DView'
import LocationTracker from '../../components/campus/LocationTracker'

function buildRoute(from, to) {
  if (from === to) return [from]

  const queue = [[from]]
  const visited = new Set([from])

  while (queue.length) {
    const path = queue.shift()
    const node = path[path.length - 1]
    const neighbors = CAMPUS_LOCATIONS[node]?.connections || []

    for (const next of neighbors) {
      if (visited.has(next)) continue
      const nextPath = [...path, next]
      if (next === to) return nextPath
      visited.add(next)
      queue.push(nextPath)
    }
  }

  return [from, to]
}

function CampusMap({ selectedRoom, currentLocation, searchResult }) {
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
              cursor:'default',
              boxShadow:isActive ? '0 0 0 4px rgba(var(--sky-rgb), 0.14)' : 'none',
            }}
          >
            {name}
          </button>
        )
      })}
    </div>
  )
}

export default function StudentNavigation() {
  const { user, showToast } = useApp()
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [search, setSearch] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [campusView, setCampusView] = useState('layout') // 'layout', '2d', '3d', '4k'
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [liveLocation, setLiveLocation] = useState(null)
  const todayKey = getTodayKey()
  const currentLocation = DEFAULT_CURRENT_LOCATION
  const todayClasses = TIMETABLE[todayKey] || []

  const route = useMemo(() => {
    const destination = selectedRoom || searchResult
    if (!destination) return []
    return buildRoute(currentLocation, destination)
  }, [currentLocation, selectedRoom, searchResult])

  const destinationDetails = selectedRoom ? CAMPUS_LOCATIONS[selectedRoom] : searchResult ? CAMPUS_LOCATIONS[searchResult] : null

  const handleSearch = () => {
    const query = search.trim().toLowerCase()
    const match = Object.keys(CAMPUS_LOCATIONS).find((room) => room.toLowerCase() === query)
      || Object.keys(CAMPUS_LOCATIONS).find((room) => room.toLowerCase().includes(query))

    setSearchResult(match || null)
  }

  const handleLocationClick = (locationName, locationDetails) => {
    setSelectedLocation({ name: locationName, ...locationDetails })
    showToast(`Selected: ${locationName}`)
    
    // Update search result to show directions
    setSearchResult(locationName)
    setSelectedRoom(null)
  }

  const handleLocationUpdate = (locationData) => {
    setLiveLocation(locationData)
  }

  return (
    <div style={{ padding:'20px 16px 100px' }}>
      <TitleWithIcon icon="navigation" style={{ marginBottom:12 }}>Campus Navigation</TitleWithIcon>
      <div style={{ fontFamily:'Cinzel, serif', fontSize:22, lineHeight:1.25, marginBottom:6 }}>
        Hello {user?.name?.split(' ')[0]}, how well do you know your university?
      </div>
      <div style={{ fontSize:13, color:'var(--muted)', marginBottom:20 }}>
        Are you finding problems to navigate to your classes when you have a particular class which is about to start?
      </div>

      <div style={{ marginBottom:18, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:16 }}>
        <div style={{ fontSize:13, fontWeight:700, marginBottom:10 }}>Want to know where other classrooms are?</div>
        <div style={{ display:'flex', gap:10, alignItems:'flex-end' }}>
          <div style={{ flex:1 }}>
            <FormInput label="Search Classroom" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Enter classroom name e.g. B-201" />
          </div>
          <button onClick={handleSearch} style={{ height:42, padding:'0 14px', background:'linear-gradient(135deg,var(--sky),var(--sky-deep))', color:'var(--gold-light)', border:'none', borderRadius:10, cursor:'pointer', fontWeight:600, fontFamily:'inherit' }}>
            Search
          </button>
        </div>
        {search && (
          <div style={{ marginTop:10, fontSize:12, color: searchResult ? 'var(--success)' : 'var(--muted)' }}>
            {searchResult ? `${searchResult} found on the campus plan below.` : 'Search for any classroom or facility on campus.'}
          </div>
        )}
      </div>

      <div style={{ marginBottom:18 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <div style={{ fontFamily:'Cinzel, serif', fontSize:16 }}>Today&apos;s Upcoming Classes</div>
          <div style={{ fontSize:12, color:'var(--muted)' }}>{todayKey}</div>
        </div>
        {todayClasses.length ? todayClasses.map((item) => (
          <button
            key={`${item.time}-${item.room}`}
            onClick={() => { setSelectedRoom(item.room); setSearchResult(null) }}
            style={{
              width:'100%',
              textAlign:'left',
              background:selectedRoom === item.room ? 'linear-gradient(135deg, rgba(var(--sky-rgb), 0.22), rgba(var(--sky-deep-rgb), 0.18))' : 'var(--surface)',
              border:selectedRoom === item.room ? '1px solid rgba(var(--sky-rgb), 0.4)' : '1px solid var(--border)',
              borderRadius:'var(--radius)',
              padding:'14px 16px',
              marginBottom:10,
              cursor:'pointer',
              fontFamily:'inherit',
              color:'var(--text)',
            }}
          >
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ minWidth:54, padding:'8px 10px', background:'rgba(var(--cream-rgb), 0.1)', borderRadius:10, fontWeight:700, color:'var(--gold-light)', textAlign:'center' }}>{item.time}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:700 }}>{item.subject}</div>
                <div style={{ fontSize:12, color:'var(--muted)', marginTop:3, display:'flex', gap:12, flexWrap:'wrap' }}>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5 }}><Icon name="lecturer" size={13} />{item.lecturer}</span>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:5 }}><Icon name="room" size={13} />{item.room}</span>
                </div>
              </div>
              <span style={{ display:'flex', color:'var(--sky)' }}><Icon name="arrowRight" size={16} /></span>
            </div>
          </button>
        )) : (
          <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:16, fontSize:13, color:'var(--muted)' }}>
            No classes are scheduled for today.
          </div>
        )}
      </div>

      {/* Location Tracker */}
      <LocationTracker 
        selectedLocation={selectedLocation} 
        onLocationUpdate={handleLocationUpdate}
      />

      <div style={{ marginBottom:18 }}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:16, marginBottom:12 }}>Campus Layout</div>
        
        {/* Campus View Display */}
        <div style={{ marginBottom:16 }}>
          {campusView === 'layout' && (
            <CampusLayoutView 
              selectedRoom={selectedRoom} 
              currentLocation={liveLocation?.name || currentLocation} 
              searchResult={searchResult} 
              onLocationClick={handleLocationClick}
            />
          )}
          {campusView === '2d' && <Blueprint2DView onLocationClick={handleLocationClick} />}
          {campusView === '3d' && <Model3DView is4K={false} onLocationClick={handleLocationClick} />}
          {campusView === '4k' && <Model3DView is4K={true} onLocationClick={handleLocationClick} />}
        </div>

        {/* Bubble-like View Selector Buttons */}
        <div style={{ display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap' }}>
          {[
            { id: 'layout', label: 'Campus Layout', icon: 'navigation' },
            { id: '2d', label: '2D', icon: 'overview' },
            { id: '3d', label: '3D', icon: 'materials' },
            { id: '4k', label: '4K', icon: 'star' }
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setCampusView(view.id)}
              style={{
                display:'flex',
                alignItems:'center',
                gap:6,
                padding:'10px 16px',
                background: campusView === view.id 
                  ? 'linear-gradient(135deg, var(--sky), var(--sky-deep))' 
                  : 'var(--surface)',
                color: campusView === view.id ? 'var(--gold-light)' : 'var(--text)',
                border: campusView === view.id 
                  ? '2px solid var(--sky)' 
                  : '1px solid var(--border)',
                borderRadius:25,
                fontSize:12,
                fontWeight:600,
                cursor:'pointer',
                transition:'all 0.3s ease',
                boxShadow: campusView === view.id 
                  ? '0 4px 15px rgba(var(--sky-rgb), 0.3)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.1)',
                transform: campusView === view.id ? 'translateY(-2px)' : 'translateY(0)',
                fontFamily:'inherit'
              }}
              onMouseEnter={(e) => {
                if (campusView !== view.id) {
                  e.target.style.background = 'var(--surface2)'
                  e.target.style.transform = 'translateY(-1px)'
                }
              }}
              onMouseLeave={(e) => {
                if (campusView !== view.id) {
                  e.target.style.background = 'var(--surface)'
                  e.target.style.transform = 'translateY(0)'
                }
              }}
            >
              <Icon name={view.icon} size={14} />
              <span>{view.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:16 }}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:16, marginBottom:8 }}>Directions</div>
        <div style={{ fontSize:12, color:'var(--muted)', marginBottom:12, display:'flex', alignItems:'center', gap:6 }}>
          <Icon name="navigation" size={14} />
          <span>Current location: {currentLocation}</span>
        </div>
        {destinationDetails ? (
          <>
            <div style={{ fontSize:14, fontWeight:700, marginBottom:4 }}>{selectedRoom || searchResult}</div>
            <div style={{ fontSize:12, color:'var(--muted)', marginBottom:14 }}>{destinationDetails.description}</div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {route.map((step, index) => (
                <div key={`${step}-${index}`} style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                  <div style={{ width:24, height:24, borderRadius:'50%', background:index === route.length - 1 ? 'var(--sky)' : 'var(--surface2)', color:index === route.length - 1 ? 'var(--navy)' : 'var(--gold-light)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, marginTop:1 }}>
                    {index + 1}
                  </div>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600 }}>{step}</div>
                    <div style={{ fontSize:12, color:'var(--muted)', marginTop:2 }}>
                      {index === 0 ? 'Start from your current position.' : index === route.length - 1 ? 'You have arrived at your destination.' : `Proceed through ${step} on your way to the classroom.`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ fontSize:13, color:'var(--muted)' }}>
            Select one of today&apos;s classes or search for a classroom to display directions across campus.
          </div>
        )}
      </div>
    </div>
  )
}
