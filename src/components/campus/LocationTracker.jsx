import { useState, useEffect } from 'react'
import { Icon } from '../Icons'

export default function LocationTracker({ selectedLocation, onLocationUpdate }) {
  const [currentLocation, setCurrentLocation] = useState({ 
    name: 'Main Entrance', 
    coordinates: { x: 50, y: 90 },
    accuracy: 10,
    timestamp: new Date()
  })
  const [isTracking, setIsTracking] = useState(false)
  const [trackingHistory, setTrackingHistory] = useState([])

  // Simulate live location updates
  useEffect(() => {
    if (!isTracking) return

    const interval = setInterval(() => {
      const locations = [
        { name: 'Main Entrance', coordinates: { x: 50, y: 90 } },
        { name: 'Block A', coordinates: { x: 22, y: 25 } },
        { name: 'Block B', coordinates: { x: 50, y: 22 } },
        { name: 'Library', coordinates: { x: 76, y: 26 } },
        { name: 'Cafeteria', coordinates: { x: 24, y: 55 } },
        { name: 'Tech Hub', coordinates: { x: 49, y: 57 } },
        { name: 'Sports Complex', coordinates: { x: 75, y: 60 } }
      ]

      // Simulate movement between locations
      const randomLocation = locations[Math.floor(Math.random() * locations.length)]
      const newLocation = {
        ...randomLocation,
        accuracy: Math.floor(Math.random() * 5) + 5,
        timestamp: new Date()
      }

      setCurrentLocation(newLocation)
      setTrackingHistory(prev => [...prev.slice(-9), newLocation])
      onLocationUpdate && onLocationUpdate(newLocation)
    }, 3000) // Update every 3 seconds

    return () => clearInterval(interval)
  }, [isTracking, onLocationUpdate])

  const toggleTracking = () => {
    setIsTracking(!isTracking)
  }

  const clearHistory = () => {
    setTrackingHistory([])
  }

  return (
    <div style={{ 
      background:'var(--surface)', 
      border:'1px solid var(--border)', 
      borderRadius:'var(--radius)', 
      padding:16,
      marginBottom:18 
    }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <Icon name="navigation" size={16} />
          <div style={{ fontFamily:'Cinzel, serif', fontSize:14, fontWeight:700 }}>
            Live Location Tracking
          </div>
          {isTracking && (
            <div style={{
              width:8,
              height:8,
              background:'var(--success)',
              borderRadius:'50%',
              animation:'pulse 2s infinite'
            }} />
          )}
        </div>
        <button
          onClick={toggleTracking}
          style={{
            padding:'6px 12px',
            background:isTracking ? 'var(--danger-bg)' : 'var(--success-bg)',
            color:isTracking ? 'var(--danger)' : 'var(--success)',
            border:isTracking ? '1px solid var(--danger-border)' : '1px solid var(--success-border)',
            borderRadius:6,
            fontSize:11,
            fontWeight:600,
            cursor:'pointer',
            fontFamily:'inherit'
          }}
        >
          {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </button>
      </div>

      {/* Current Location Display */}
      <div style={{ marginBottom:12 }}>
        <div style={{ fontSize:12, color:'var(--muted)', marginBottom:4 }}>Current Location:</div>
        <div style={{ fontSize:14, fontWeight:600, color:'var(--text)' }}>
          {currentLocation.name}
        </div>
        <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>
          Accuracy: ±{currentLocation.accuracy}m • Updated: {currentLocation.timestamp.toLocaleTimeString()}
        </div>
      </div>

      {/* Selected Location Info */}
      {selectedLocation && (
        <div style={{ 
          padding:10, 
          background:'rgba(var(--sky-rgb), 0.1)', 
          border:'1px solid rgba(var(--sky-rgb), 0.3)', 
          borderRadius:8,
          marginBottom:12 
        }}>
          <div style={{ fontSize:12, color:'var(--muted)', marginBottom:2 }}>Selected Location:</div>
          <div style={{ fontSize:13, fontWeight:600, color:'var(--sky)' }}>
            {selectedLocation.name}
          </div>
          <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>
            {selectedLocation.description}
          </div>
        </div>
      )}

      {/* Tracking History */}
      {trackingHistory.length > 0 && (
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
            <div style={{ fontSize:12, color:'var(--muted)' }}>Recent Movement:</div>
            <button
              onClick={clearHistory}
              style={{
                padding:'2px 6px',
                background:'transparent',
                color:'var(--muted)',
                border:'1px solid var(--border)',
                borderRadius:4,
                fontSize:10,
                cursor:'pointer',
                fontFamily:'inherit'
              }}
            >
              Clear
            </button>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
            {trackingHistory.slice(-3).reverse().map((location, index) => (
              <div key={location.timestamp.getTime()} style={{
                display:'flex',
                alignItems:'center',
                gap:8,
                fontSize:11,
                color:'var(--muted)',
                opacity:1 - (index * 0.3)
              }}>
                <Icon name="navigation" size={10} />
                <span>{location.name}</span>
                <span style={{ marginLeft:'auto' }}>
                  {location.timestamp.toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Location Status */}
      <div style={{ 
        marginTop:12, 
        padding:8, 
        background:isTracking ? 'rgba(var(--success-rgb), 0.1)' : 'rgba(var(--muted-rgb), 0.1)',
        borderRadius:6,
        fontSize:11,
        color:isTracking ? 'var(--success)' : 'var(--muted)',
        textAlign:'center'
      }}>
        {isTracking ? '🔴 Tracking your location in real-time' : '⚪ Location tracking is paused'}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
