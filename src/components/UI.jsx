import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { createPortal } from 'react-dom'
import { Icon } from './Icons'

/* ── Toast Container ── */
export function ToastContainer() {
  const { toasts } = useApp()
  return createPortal(
    <div style={{ position:'fixed', bottom:24, right:24, zIndex:9999, display:'flex', flexDirection:'column', gap:8, pointerEvents:'none' }}>
      {toasts.map(t => (
        <div key={t.id} style={{ background:'rgba(15,23,36,0.96)', border:'1px solid var(--border2)', borderLeft:'3px solid var(--sky)', borderRadius:10, padding:'12px 18px', fontSize:13, color:'var(--text)', animation:'toastIn 0.3s ease', maxWidth:300, boxShadow:'var(--shadow)' }}>
          {t.msg}
        </div>
      ))}
    </div>,
    document.body
  )
}

/* ── Button ── */
export function Btn({ children, variant = 'gold', onClick, style = {}, small = false, disabled = false }) {
  const base = {
    padding: small ? '6px 14px' : '10px 22px',
    fontSize: small ? 12 : 13,
    fontWeight: 600,
    borderRadius: 9,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.5 : 1,
  }
  const variants = {
    gold: { background: 'linear-gradient(135deg, var(--gold), var(--sky))', color: 'var(--navy)' },
    outline: { background: 'var(--surface-soft)', border: '1px solid var(--border2)', color: 'var(--text)' },
    danger: { background: 'var(--danger-bg)', border: '1px solid var(--danger-border)', color: 'var(--danger)' },
    ghost: { background: 'transparent', border: 'none', color: 'var(--sky)', padding: '4px 0' },
  }
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  )
}

export function TitleWithIcon({ icon, children, size = 18, style = {} }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, ...style }}>
      <div style={{ width:size + 12, height:size + 12, borderRadius:10, background:'var(--surface2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--sky)' }}>
        <Icon name={icon} size={size} />
      </div>
      <span style={{ fontFamily:'Cinzel, serif', fontSize:18 }}>{children}</span>
    </div>
  )
}

/* ── Badge ── */
export function Badge({ children, color = 'gold' }) {
  const colors = {
    gold: { background: 'rgba(var(--cream-rgb), 0.12)', color: 'var(--gold)' },
    green: { background: 'var(--success-bg)', color: 'var(--success)' },
    red: { background: 'var(--danger-bg)', color: 'var(--danger)' },
    blue: { background: 'var(--info-bg)', color: 'var(--sky)' },
    muted: { background: 'var(--surface2)', color: 'var(--muted)' },
  }
  return (
    <span style={{ display:'inline-block', padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700, ...colors[color] }}>
      {children}
    </span>
  )
}

/* ── Card Panel ── */
export function Panel({ title, action, onAction, children, style = {} }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:20, marginBottom:18, ...style }}>
      {title && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <span style={{ fontFamily:'Cinzel, serif', fontSize:14, color:'var(--text)' }}>{title}</span>
          {action && <Btn variant="ghost" onClick={onAction}>{action}</Btn>}
        </div>
      )}
      {children}
    </div>
  )
}

/* ── Stat Card ── */
export function StatCard({ label, value, sub, subType = 'up' }) {
  return (
    <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:18 }}>
      <div style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'1.5px', color:'var(--muted)', marginBottom:8 }}>{label}</div>
      <div style={{ fontFamily:'Cinzel, serif', fontSize:28, fontWeight:700, color:'var(--gold)' }}>{value}</div>
      {sub && <div style={{ fontSize:11, marginTop:4, color: subType === 'up' ? 'var(--success)' : 'var(--danger)' }}>{sub}</div>}
    </div>
  )
}

/* ── Form Input ── */
export function FormInput({ label, type = 'text', value, onChange, placeholder, style = {} }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
      {label && <label style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'1.2px', color:'var(--muted)', fontWeight:600 }}>{label}</label>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width:'100%', background:'var(--input-bg)', border:`1px solid ${focused ? 'var(--sky)' : 'var(--input-border)'}`, borderRadius:9, padding:'11px 14px', color:'var(--text)', fontSize:14, fontFamily:'inherit', outline:'none', transition:'border-color 0.2s, box-shadow 0.2s', boxShadow: focused ? '0 0 0 3px var(--focus-ring)' : 'none', ...style }}
      />
    </div>
  )
}

/* ── Form Select ── */
export function FormSelect({ label, value, onChange, options, style = {} }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
      {label && <label style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'1.2px', color:'var(--muted)', fontWeight:600 }}>{label}</label>}
      <select
        value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width:'100%', background:'var(--input-bg)', border:`1px solid ${focused ? 'var(--sky)' : 'var(--input-border)'}`, borderRadius:9, padding:'11px 14px', color:'var(--text)', fontSize:14, fontFamily:'inherit', outline:'none', transition:'border-color 0.2s, box-shadow 0.2s', boxShadow: focused ? '0 0 0 3px var(--focus-ring)' : 'none', ...style }}
      >
        {options.map(o => typeof o === 'string'
          ? <option key={o} value={o} style={{ background:'var(--navy-mid)' }}>{o}</option>
          : <option key={o.value} value={o.value} style={{ background:'var(--navy-mid)' }}>{o.label}</option>
        )}
      </select>
    </div>
  )
}

/* ── Admin Table ── */
export function AdminTable({ cols, rows }) {
  return (
    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', minWidth:500 }}>
        <thead>
          <tr>
            {cols.map(c => (
              <th key={c} style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'1px', color:'var(--muted)', textAlign:'left', padding:'8px 12px', borderBottom:'1px solid var(--border2)', whiteSpace:'nowrap' }}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ transition:'background 0.15s' }}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding:'11px 12px', fontSize:13, borderBottom: i < rows.length - 1 ? '1px solid rgba(var(--cream-rgb), 0.06)' : 'none' }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Modal ── */
export function Modal({ title, onClose, children, maxWidth = 480 }) {
  return createPortal(
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{ position:'fixed', inset:0, background:'var(--overlay)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:500, padding:20, animation:'fadeIn 0.2s ease' }}
    >
      <div style={{ background:'var(--navy)', border:'1px solid var(--border)', borderRadius:16, width:'100%', maxWidth, maxHeight:'90vh', overflowY:'auto', animation:'slideUp 0.25s ease' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'18px 22px', borderBottom:'1px solid var(--border)' }}>
          <span style={{ fontFamily:'Cinzel, serif', fontSize:15, color:'var(--text)' }}>{title}</span>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div style={{ padding:22 }}>{children}</div>
      </div>
    </div>,
    document.body
  )
}

/* ── Upload Zone ── */
export function UploadZone({ onFakeUpload, label = 'Drop files here or click to browse', sub = 'PDF, DOCX, PPTX — max 50MB' }) {
  return (
    <div
      onClick={onFakeUpload}
      style={{ border:'2px dashed rgba(var(--sky-rgb), 0.36)', borderRadius:10, padding:28, textAlign:'center', cursor:'pointer', transition:'all 0.2s', marginBottom:16 }}
      onMouseEnter={e => { e.currentTarget.style.borderColor='var(--sky)'; e.currentTarget.style.background='rgba(var(--sky-rgb), 0.08)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(var(--sky-rgb), 0.36)'; e.currentTarget.style.background='transparent' }}
    >
      <div style={{ display:'flex', justifyContent:'center', marginBottom:8, color:'var(--sky)' }}>
        <Icon name="folder" size={28} />
      </div>
      <div style={{ fontSize:14, fontWeight:500 }}>{label}</div>
      <div style={{ fontSize:12, color:'var(--muted)', marginTop:4 }}>{sub}</div>
    </div>
  )
}

/* ── Progress Bar ── */
export function ProgressBar({ value, color = 'var(--gold)' }) {
  return (
    <div style={{ height:3, background:'var(--surface2)', borderRadius:2, overflow:'hidden' }}>
      <div style={{ height:'100%', width:`${value}%`, background: `linear-gradient(90deg, ${color}, var(--sky))`, borderRadius:2, transition:'width 0.5s ease' }} />
    </div>
  )
}

/* ── Avatar ── */
export function Avatar({ name, size = 36, fontSize = 13 }) {
  const initials = name?.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || '?'
  return (
    <div style={{ width:size, height:size, background:'linear-gradient(135deg, var(--gold), var(--gold-dim))', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize, color:'var(--navy)', flexShrink:0 }}>
      {initials}
    </div>
  )
}
