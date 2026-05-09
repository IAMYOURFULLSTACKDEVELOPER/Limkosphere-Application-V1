import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { INITIAL_STUDENTS, INITIAL_ASSIGNMENTS, MATERIALS } from '../data/constants'
import { supabase } from '../supabaseClient'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS)
  const [materials, setMaterials] = useState(MATERIALS)
  const [chatHistory, setChatHistory] = useState([])
  const [toasts, setToasts] = useState([])

  const fetchProfile = useCallback(async (userId, sessionUser) => {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) {
      console.error('Error fetching profile:', error)
      return null
    }
    return { ...profile, email: sessionUser.email }
  }, [])

  useEffect(() => {
    // Initial session check
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) {
        const profile = await fetchProfile(session.user.id, session.user)
        setUser(profile)
      }
      setLoading(false)
    }

    checkSession()

    // Auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        const profile = await fetchProfile(session.user.id, session.user)
        setUser(profile)
      } else {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [fetchProfile])

  const showToast = useCallback((msg) => {
    const id = Date.now() + Math.random()
    setToasts(p => [...p, { id, msg }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200)
  }, [])

  const signIn = useCallback((userData) => {
    setUser(userData)
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setChatHistory([])
  }, [])

  const markAssignmentDone = useCallback((id) => {
    setAssignments(p => p.map(a => a.id === id ? { ...a, done: true, progress: 100 } : a))
  }, [])

  const submitAssignment = useCallback((id, file) => {
    const fileSize = file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`

    const url = URL.createObjectURL(file)

    setAssignments((prev) => prev.map((assignment) => {
      if (assignment.id !== id) return assignment

      if (assignment.submission?.url && assignment.submission.url.startsWith('blob:')) {
        URL.revokeObjectURL(assignment.submission.url)
      }

      return {
        ...assignment,
        done: true,
        progress: 100,
        submission: {
          fileName: file.name,
          fileType: file.type || 'application/octet-stream',
          fileSize,
          url,
          submittedAt: new Date().toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      }
    }))
  }, [])

  const gradeAssignment = useCallback((id, score) => {
    setAssignments(p => p.map(a => a.id === id ? { ...a, score, done: true } : a))
  }, [])

  const addMaterial = useCallback((mat) => {
    setMaterials(p => [...p, { ...mat, id: Date.now() }])
  }, [])

  const removeMaterial = useCallback((id) => {
    setMaterials(p => p.filter(m => m.id !== id))
  }, [])

  const addStudent = useCallback((student) => {
    setStudents(p => [...p, student])
  }, [])

  const removeStudent = useCallback((id) => {
    setStudents(p => p.filter(s => s.id !== id))
  }, [])

  return (
    <AppContext.Provider value={{
      user, loading, signIn, signOut,
      students, setStudents, addStudent, removeStudent,
      assignments, setAssignments, markAssignmentDone, gradeAssignment, submitAssignment,
      materials, addMaterial, removeMaterial,
      chatHistory, setChatHistory,
      showToast, toasts,
    }}>
      {!loading && children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
