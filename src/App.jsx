import { AppProvider, useApp } from './context/AppContext'
import AuthScreen from './components/AuthScreen'
import Header from './components/Header'
import CollectionView from './components/CollectionView'

function AppContent() {
  const { user } = useApp()
  if (!user) return <AuthScreen />
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CollectionView />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
