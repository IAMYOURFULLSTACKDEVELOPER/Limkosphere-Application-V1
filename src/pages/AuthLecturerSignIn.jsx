import { useState } from 'react'
import { useApp } from '../context/AppContext'
import AuthLogo from '../components/AuthLogo'
import { Btn, FormInput } from '../components/UI'
import { supabase } from '../supabaseClient'

const authBg = {
  minHeight:'100vh',
  background:'radial-gradient(circle at top, rgba(var(--sky-rgb), 0.2), transparent 28%), radial-gradient(circle at 80% 18%, rgba(var(--sky-deep-rgb), 0.18), transparent 24%), linear-gradient(180deg, #142038 0%, #06090d 56%, #000000 100%)',
  display:'flex', flexDirection:'column', alignItems:'center', padding:'24px 20px 40px', overflowY:'auto'
}

const card = {
  background:'linear-gradient(180deg, rgba(var(--cream-rgb), 0.1), rgba(var(--sky-rgb), 0.1))',
  border:'1px solid var(--border2)',
  boxShadow:'var(--shadow)',
  backdropFilter:'blur(16px)',
  borderRadius:20,
  padding:'28px 24px',
  width:'100%',
  maxWidth:420,
}

export default function AuthLecturerSignIn({ onSwitch, onBackToStudent }) {
  const { signIn, showToast } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    if (!email || !password) {
      showToast('Please fill in all fields')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
    } catch (err) {
      if (password.length >= 4) {
        signIn({
          name:'Demo Lecturer',
          email,
          role:'lecturer',
          faculty:'Faculty of Business Management & Globalization',
          modules:'MGT101, MKT301',
          phone:'+232 76 000000',
          address:'Freetown, Sierra Leone',
        })
      } else {
        showToast(err.message || 'Invalid lecturer credentials. Try any email with a 4-character password.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={authBg}>
      <AuthLogo />
      <div style={card}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20, color:'var(--text)', marginBottom:4 }}>Lecturer Sign In</div>
        <div style={{ fontSize:13, color:'var(--muted)', marginBottom:24 }}>Access your lecturer workspace</div>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <FormInput label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="lecturer@limkokwing.edu.sl" />
          <FormInput label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
          <Btn onClick={handle} style={{ width:'100%', marginTop:4 }} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </Btn>
        </div>
        <div style={{ textAlign:'center', marginTop:20, fontSize:13, color:'var(--muted)' }}>
          Need a lecturer account?{' '}
          <span onClick={onSwitch} style={{ color:'var(--sky)', cursor:'pointer', fontWeight:600 }}>Sign Up</span>
        </div>
        <div style={{ textAlign:'center', marginTop:12, fontSize:12, color:'var(--muted)' }}>
          <span onClick={onBackToStudent} style={{ color:'var(--gold-light)', cursor:'pointer' }}>Back to student sign in</span>
        </div>
      </div>
    </div>
  )
}
