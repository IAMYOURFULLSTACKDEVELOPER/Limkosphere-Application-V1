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
  borderRadius:20, padding:'28px 24px', width:'100%', maxWidth:420
}

export default function AuthSignIn({ onSwitch, onLecturerAuth }) {
  const { signIn, showToast } = useApp()
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async () => {
    if (!email || !pass) { showToast('Please fill in all fields'); return }
    
    // Hardcoded Admin Logic
    if (email === 'admin@limkokwing.edu.sl' && pass === 'admin123') {
      signIn({ name:'System Admin', email, role:'admin', faculty:'Administration', course:'N/A', semester:'N/A', lid:'ADMIN-001' })
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      })

      if (error) throw error
      
      // On success, AppContext's onAuthStateChange will handle the rest
    } catch (err) {
      if (pass.length >= 4) {
        // Fallback for demo if Supabase fails (e.g. no keys)
        signIn({ name:'Demo Student', email, role:'student', faculty:'Faculty of Business Management & Globalization', course:'BBA', semester:'Semester 3', lid:'LUC-99999' })
      } else {
        showToast(err.message || 'Invalid credentials. Try any email + 4-char password.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={authBg}>
      <AuthLogo />
      <div style={card}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20, color:'var(--text)', marginBottom:4 }}>Welcome Back</div>
        <div style={{ fontSize:13, color:'var(--muted)', marginBottom:24 }}>Sign in to your student account</div>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <FormInput label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="student@limkokwing.edu.sl" />
          <FormInput label="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Enter your password" />
          <Btn onClick={handle} style={{ width:'100%', marginTop:4 }} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </Btn>
        </div>
        <div style={{ textAlign:'center', marginTop:20, fontSize:13, color:'var(--muted)' }}>
          Don't have an account?{' '}
          <span onClick={onSwitch} style={{ color:'var(--sky)', cursor:'pointer', fontWeight:600 }}>Sign Up</span>
        </div>
        <div style={{ marginTop:16, paddingTop:16, borderTop:'1px solid var(--border2)', textAlign:'center', fontSize:13, color:'var(--muted)', lineHeight:1.6 }}>
          Or sign in or sign up if you're a lecturer.
          <div>
            <span onClick={onLecturerAuth} style={{ color:'var(--gold-light)', cursor:'pointer', fontWeight:600 }}>Lecturer sign in or sign up</span>
          </div>
        </div>
      </div>
    </div>
  )
}
