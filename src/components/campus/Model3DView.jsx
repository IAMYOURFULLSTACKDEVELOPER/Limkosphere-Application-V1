import { useState, useRef, useEffect } from 'react'

export default function Model3DView({ is4K = false, onLocationClick }) {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const handleWheel = (e) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(prev => Math.max(0.5, Math.min(3, prev * delta)))
  }

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false })
      return () => container.removeEventListener('wheel', handleWheel)
    }
  }, [])

  const quality = is4K ? '4K' : 'HD'
  const colors = is4K ? {
    building1: 'linear-gradient(135deg, #8B4513, #A0522D)',
    building2: 'linear-gradient(135deg, #2F4F4F, #708090)',
    building3: 'linear-gradient(135deg, #4682B4, #5F9EA0)',
    ground: 'linear-gradient(135deg, #228B22, #32CD32)',
    glass: 'rgba(135, 206, 235, 0.3)'
  } : {
    building1: 'rgba(74, 144, 226, 0.8)',
    building2: 'rgba(74, 144, 226, 0.6)',
    building3: 'rgba(74, 144, 226, 0.7)',
    ground: 'rgba(34, 139, 34, 0.3)',
    glass: 'rgba(135, 206, 235, 0.2)'
  }

  return (
    <div style={{ position:'relative', minHeight:400 }}>
      {/* Controls info */}
      <div style={{
        position:'absolute',
        top:10,
        left:10,
        background:'rgba(0, 0, 0, 0.7)',
        color:'white',
        padding:'8px 12px',
        borderRadius:8,
        fontSize:11,
        zIndex:10,
        backdropFilter:'blur(10px)'
      }}>
        <div style={{ marginBottom:4 }}>🖱️ Drag to pan</div>
        <div style={{ marginBottom:4 }}>🎯 Scroll to zoom</div>
        <div>📐 Scale: {Math.round(scale * 100)}%</div>
      </div>

      {/* Quality indicator */}
      <div style={{
        position:'absolute',
        top:10,
        right:10,
        background:is4K ? 'linear-gradient(135deg, #FFD700, #FFA500)' : 'linear-gradient(135deg, #4a90e2, #357abd)',
        color:'white',
        padding:'6px 12px',
        borderRadius:20,
        fontSize:10,
        fontWeight:'bold',
        zIndex:10,
        textTransform:'uppercase',
        letterSpacing:1
      }}>
        {quality} View
      </div>

      {/* 3D Model Container */}
      <div
        ref={containerRef}
        style={{
          position:'relative',
          width:'100%',
          height:400,
          background:is4K 
            ? 'linear-gradient(135deg, #87CEEB 0%, #98FB98 50%, #F0E68C 100%)'
            : 'linear-gradient(135deg, #1a1f2e 0%, #0f1419 100%)',
          border:'2px solid',
          borderColor: is4K ? '#FFD700' : '#4a90e2',
          borderRadius:'var(--radius)',
          overflow:'hidden',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.3s ease',
            width:'100%',
            height:'100%',
            display:'flex',
            alignItems:'center',
            justifyContent:'center'
          }}
        >
          {/* 3D Buildings */}
          <div style={{ position:'relative', width:300, height:300 }}>
            {/* Building A - 3D effect */}
            <button
              onClick={() => onLocationClick && onLocationClick('A-201', { description: 'Block A - Main Academic Building' })}
              style={{
                position:'absolute',
                left:20,
                top:30,
                width:80,
                height:100,
                background:colors.building1,
                borderRadius:8,
                transform: 'rotateY(15deg) rotateX(-10deg)',
                boxShadow: is4K 
                  ? '0 10px 30px rgba(0,0,0,0.3)'
                  : '0 5px 20px rgba(0,0,0,0.5)',
                border: is4K ? '2px solid #654321' : '1px solid rgba(74, 144, 226, 0.5)',
                cursor:'pointer',
                transition:'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'rotateY(15deg) rotateX(-10deg) scale(1.05)' }}
              onMouseLeave={(e) => { e.target.style.transform = 'rotateY(15deg) rotateX(-10deg) scale(1)' }}
            >
              {/* Windows */}
              {[...Array(3)].map((_, floor) => (
                <div key={floor} style={{
                  position:'absolute',
                  top:10 + floor * 30,
                  left:10,
                  right:10,
                  height:15,
                  background:colors.glass,
                  borderRadius:2,
                  border: is4K ? '1px solid #4682B4' : 'none',
                  pointerEvents:'none'
                }} />
              ))}
              <div style={{
                position:'absolute',
                bottom:5,
                left:5,
                right:5,
                textAlign:'center',
                color:is4K ? '#FFF' : '#4a90e2',
                fontSize:8,
                fontWeight:'bold',
                pointerEvents:'none'
              }}>
                BLOCK A
              </div>
            </button>

            {/* Building B - 3D effect */}
            <button
              onClick={() => onLocationClick && onLocationClick('B-301', { description: 'Block B - Science & Technology' })}
              style={{
                position:'absolute',
                left:120,
                top:20,
                width:70,
                height:120,
                background:colors.building2,
                borderRadius:8,
                transform: 'rotateY(-10deg) rotateX(-8deg)',
                boxShadow: is4K 
                  ? '0 10px 30px rgba(0,0,0,0.3)'
                  : '0 5px 20px rgba(0,0,0,0.5)',
                border: is4K ? '2px solid #2F4F4F' : '1px solid rgba(74, 144, 226, 0.5)',
                cursor:'pointer',
                transition:'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'rotateY(-10deg) rotateX(-8deg) scale(1.05)' }}
              onMouseLeave={(e) => { e.target.style.transform = 'rotateY(-10deg) rotateX(-8deg) scale(1)' }}
            >
              {/* Windows */}
              {[...Array(4)].map((_, floor) => (
                <div key={floor} style={{
                  position:'absolute',
                  top:8 + floor * 25,
                  left:8,
                  right:8,
                  height:12,
                  background:colors.glass,
                  borderRadius:2,
                  border: is4K ? '1px solid #4682B4' : 'none',
                  pointerEvents:'none'
                }} />
              ))}
              <div style={{
                position:'absolute',
                bottom:5,
                left:5,
                right:5,
                textAlign:'center',
                color:is4K ? '#FFF' : '#4a90e2',
                fontSize:8,
                fontWeight:'bold',
                pointerEvents:'none'
              }}>
                BLOCK B
              </div>
            </button>

            {/* Library - 3D effect */}
            <button
              onClick={() => onLocationClick && onLocationClick('Library', { description: 'Main Library Building' })}
              style={{
                position:'absolute',
                left:200,
                top:40,
                width:75,
                height:80,
                background:colors.building3,
                borderRadius:12,
                transform: 'rotateY(5deg) rotateX(-5deg)',
                boxShadow: is4K 
                  ? '0 10px 30px rgba(0,0,0,0.3)'
                  : '0 5px 20px rgba(0,0,0,0.5)',
                border: is4K ? '2px solid #4682B4' : '1px solid rgba(74, 144, 226, 0.5)',
                cursor:'pointer',
                transition:'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.target.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)' }}
              onMouseLeave={(e) => { e.target.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1)' }}
            >
              {/* Glass dome effect */}
              <div style={{
                position:'absolute',
                top:-15,
                left:10,
                right:10,
                height:20,
                background:colors.glass,
                borderRadius:'50% 50% 0 0',
                border: is4K ? '2px solid #87CEEB' : '1px solid rgba(74, 144, 226, 0.5)',
                pointerEvents:'none'
              }} />
              <div style={{
                position:'absolute',
                bottom:5,
                left:5,
                right:5,
                textAlign:'center',
                color:is4K ? '#FFF' : '#4a90e2',
                fontSize:8,
                fontWeight:'bold',
                pointerEvents:'none'
              }}>
                LIBRARY
              </div>
            </button>

            {/* Ground plane */}
            <div style={{
              position:'absolute',
              bottom:0,
              left:0,
              right:0,
              height:40,
              background:colors.ground,
              borderRadius:8,
              transform: 'rotateX(70deg)',
              opacity:0.6
            }} />

            {/* Trees/landscaping */}
            <div style={{
              position:'absolute',
              left:50,
              bottom:20,
              width:15,
              height:25,
              background:is4K ? '#228B22' : 'rgba(34, 139, 34, 0.7)',
              borderRadius:'50% 50% 0 0',
              transform: 'rotateY(20deg)'
            }} />
            <div style={{
              position:'absolute',
              left:180,
              bottom:25,
              width:12,
              height:20,
              background:is4K ? '#228B22' : 'rgba(34, 139, 34, 0.7)',
              borderRadius:'50% 50% 0 0',
              transform: 'rotateY(-15deg)'
            }} />
          </div>
        </div>
      </div>

      {/* Reset button */}
      <button
        onClick={() => { setScale(1); setPosition({ x: 0, y: 0 }) }}
        style={{
          position:'absolute',
          bottom:10,
          right:10,
          background:is4K ? '#FFD700' : '#4a90e2',
          color:'white',
          border:'none',
          borderRadius:8,
          padding:'8px 16px',
          fontSize:11,
          fontWeight:'bold',
          cursor:'pointer',
          zIndex:10
        }}
      >
        Reset View
      </button>
    </div>
  )
}
