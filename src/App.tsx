import './App.css'
import './sec/theme.css'
import './sec/typography.css'
import './sec/layout.css'
import './sec/accessibility.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Auth from './components/Auth'
import HomeBrowse from './components/HomeBrowse'
import NowPlayingBar from './components/NowPlayingBar'
import AdminSongs from './components/AdminSongs'
import { AppProvider } from './context/AppContext'

const AppContent = () => {
  const location = useLocation()
  const isAuthPage = location.pathname === '/auth'

  return (
    <div className="app-shell" style={{ background: '#ffffff', minHeight: '100vh' }}>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      
      <main id="main-content" className="main" role="main" style={{ paddingBottom: isAuthPage ? 0 : 80 }}>
        <Routes>
          <Route path="/" element={<HomeBrowse />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin/songs" element={<AdminSongs />} />
        </Routes>
      </main>

      {!isAuthPage && <NowPlayingBar />}
    </div>
  )
}

function App() {
  const basename = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL.slice(0, -1) 
    : import.meta.env.BASE_URL
    
  return (
    <AppProvider>
      <BrowserRouter basename={basename}>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
