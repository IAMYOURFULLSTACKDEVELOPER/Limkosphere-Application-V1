import { useNavigate, useLocation } from 'react-router-dom'

export function useSmartNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  const navigateToAuth = (authType = 'signin') => {
    navigate(`/auth/${authType}`)
  }

  const navigateToRoleDashboard = (role) => {
    const roleRoutes = {
      admin: '/admin',
      lecturer: '/lecturer', 
      student: '/student'
    }
    navigate(roleRoutes[role] || '/student')
  }

  const navigateToPage = (page, params = {}) => {
    const { pathname } = location
    const basePath = pathname.split('/')[1] // admin, lecturer, student, or auth
    
    if (basePath === 'auth') {
      navigateToAuth(page)
    } else {
      navigate(`/${basePath}/${page}`, { state: params })
    }
  }

  const navigateBack = () => {
    if (window.history.length > 2) {
      navigate(-1)
    } else {
      navigateToAuth('signin')
    }
  }

  const getCurrentPath = () => {
    return location.pathname
  }

  const isCurrentPath = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return {
    navigate,
    navigateToAuth,
    navigateToRoleDashboard,
    navigateToPage,
    navigateBack,
    getCurrentPath,
    isCurrentPath,
    location
  }
}
