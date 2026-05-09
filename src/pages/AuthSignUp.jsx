import { useState } from 'react'
import { useApp } from '../context/AppContext'
import AuthLogo from '../components/AuthLogo'
import { Btn, FormInput, FormSelect } from '../components/UI'
import { FACULTIES, SEMESTERS } from '../data/constants'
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
  borderRadius:20, padding:'28px 24px', width:'100%', maxWidth:460
}

export default function AuthSignUp({ onSwitch }) {
  const { showToast } = useApp()
  const [loading, setLoading] = useState(false)
  const [f, setF] = useState({ name:'', dob:'', faculty:'', course:'', semester:'', email:'', lid:'', password:'' })
  const set = k => e => setF(p => ({ ...p, [k]: e.target.value }))

  const handle = async () => {
    if (Object.values(f).some(v => !v)) { showToast('Please fill in all fields'); return }
    
    setLoading(true)
    try {
      // 1. Sign up user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: f.email,
        password: f.password,
      })

      if (authError) throw authError

      if (authData.user) {
        // 2. Create profile in profiles table
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([{
            id: authData.user.id,
            name: f.name,
            dob: f.dob,
            faculty: f.faculty,
            course: f.course,
            semester: f.semester,
            lid: f.lid,
            role: 'student'
          }])

        if (profileError) throw profileError

        showToast('Account created. Please check your email for verification.')
        if (onSwitch) onSwitch() // Go back to sign in
      }
    } catch (err) {
      showToast(err.message || 'An error occurred during sign up')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={authBg}>
      <AuthLogo sub="Create Your Account" />
      <div style={card}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20, color:'var(--text)', marginBottom:4 }}>Student Registration</div>
        <div style={{ fontSize:13, color:'var(--muted)', marginBottom:24 }}>Join Limkokwing's digital campus</div>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Full Name" value={f.name} onChange={set('name')} placeholder="Your full name" />
            <FormInput label="Date of Birth" type="date" value={f.dob} onChange={set('dob')} />
          </div>
          <FormSelect label="Faculty" value={f.faculty} onChange={set('faculty')}
            options={[{ value:'', label:'Select Faculty' }, ...FACULTIES.map(x => ({ value:x, label:x }))]} />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Course" value={f.course} onChange={set('course')} placeholder="e.g. BBA" />
            <FormSelect label="Current Semester" value={f.semester} onChange={set('semester')}
              options={[{ value:'', label:'Select' }, ...SEMESTERS.map(x => ({ value:x, label:x }))]} />
          </div>
          <FormInput label="Email Address" type="email" value={f.email} onChange={set('email')} placeholder="student@limkokwing.edu.sl" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Limkokwing ID" value={f.lid} onChange={set('lid')} placeholder="LUC-XXXXX" />
            <FormInput label="Password" type="password" value={f.password} onChange={set('password')} placeholder="Create password" />
          </div>
          <Btn onClick={handle} style={{ width:'100%' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Btn>
        </div>
        <div style={{ textAlign:'center', marginTop:20, fontSize:13, color:'var(--muted)' }}>
          Already have an account?{' '}
          <span onClick={onSwitch} style={{ color:'var(--sky)', cursor:'pointer', fontWeight:600 }}>Sign In</span>
        </div>
      </div>
    </div>
  )
}
