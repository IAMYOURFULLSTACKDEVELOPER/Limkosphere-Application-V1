import { useState } from 'react'
import { useApp } from '../context/AppContext'
import AuthLogo from '../components/AuthLogo'
import { Btn, FormInput, FormSelect } from '../components/UI'
import { FACULTIES } from '../data/constants'
import { supabase } from '../supabaseClient'

const LECTURER_TOKEN_KEY = 'LUCT@BestSL'

const authBg = {
  height:'100vh',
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
  maxWidth:520,
}

export default function AuthLecturerSignUp({ onSwitch, onBackToStudent }) {
  const { showToast } = useApp()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name:'',
    dob:'',
    address:'',
    phone:'',
    faculty:'',
    modules:'',
    email:'',
    lecturerToken:'',
    password:'',
    confirmPassword:'',
  })

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handle = async () => {
    if (Object.values(form).some((value) => !value)) {
      showToast('Please fill in all fields')
      return
    }
    if (form.password !== form.confirmPassword) {
      showToast('Passwords do not match')
      return
    }
    if (form.lecturerToken !== LECTURER_TOKEN_KEY) {
      showToast('Invalid LimkoSphere token key')
      return
    }

    setLoading(true)
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      })

      if (authError) throw authError

      if (authData.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([{
            id: authData.user.id,
            name: form.name,
            dob: form.dob,
            address: form.address,
            phone: form.phone,
            faculty: form.faculty,
            modules: form.modules,
            role: 'lecturer',
          }])

        if (profileError) throw profileError

        showToast('Lecturer account created. Please check your email for verification.')
        onSwitch?.()
      }
    } catch (err) {
      showToast(err.message || 'An error occurred during lecturer sign up')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={authBg}>
      <AuthLogo sub="Create your lecturer account to manage classes, materials, and grading." />
      <div style={card}>
        <div style={{ fontFamily:'Cinzel, serif', fontSize:20, color:'var(--text)', marginBottom:4 }}>Lecturer Registration</div>
        <div style={{ fontSize:13, color:'var(--muted)', marginBottom:24 }}>Set up your lecturer profile</div>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Full Name" value={form.name} onChange={set('name')} placeholder="Your full name" />
            <FormInput label="Date of Birth" type="date" value={form.dob} onChange={set('dob')} />
          </div>
          <FormInput label="Address" value={form.address} onChange={set('address')} placeholder="Your residential address" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Telephone Number" value={form.phone} onChange={set('phone')} placeholder="+232 ..." />
            <FormInput label="Email Address" type="email" value={form.email} onChange={set('email')} placeholder="lecturer@limkokwing.edu.sl" />
          </div>
          <FormSelect
            label="Faculty"
            value={form.faculty}
            onChange={set('faculty')}
            options={[{ value:'', label:'Select Faculty' }, ...FACULTIES.map((item) => ({ value:item, label:item }))]}
          />
          <FormInput label="Modules You Lecture" value={form.modules} onChange={set('modules')} placeholder="MGT101, MKT301" />
          <FormInput
            label="LimkoSphere Token Key"
            type="password"
            value={form.lecturerToken}
            onChange={set('lecturerToken')}
            placeholder="Enter lecturer access token"
          />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <FormInput label="Create Password" type="password" value={form.password} onChange={set('password')} placeholder="Create password" />
            <FormInput label="Confirm Password" type="password" value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="Confirm password" />
          </div>
          <Btn onClick={handle} style={{ width:'100%' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Lecturer Account'}
          </Btn>
        </div>
        <div style={{ textAlign:'center', marginTop:20, fontSize:13, color:'var(--muted)' }}>
          Already have a lecturer account?{' '}
          <span onClick={onSwitch} style={{ color:'var(--sky)', cursor:'pointer', fontWeight:600 }}>Sign In</span>
        </div>
        <div style={{ textAlign:'center', marginTop:12, fontSize:12, color:'var(--muted)' }}>
          <span onClick={onBackToStudent} style={{ color:'var(--gold-light)', cursor:'pointer' }}>Back to student sign in</span>
        </div>
      </div>
    </div>
  )
}
