import { AppProvider } from './context/AppContext'
import { ToastContainer } from './components/UI'
import SmartRouter from './components/SmartRouter'

export default function App() {
  return (
    <AppProvider>
      <SmartRouter />
      <ToastContainer />
    </AppProvider>
  )
}
