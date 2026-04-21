import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ModeProvider } from './context/ModeContext.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import { siteCopy } from './content/siteCopy.js'

function App() {
  const location = useLocation()

  return (
    <ModeProvider>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage copy={siteCopy} />} />
          <Route path="/projects/:slug" element={<ProjectPage copy={siteCopy} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </ModeProvider>
  )
}

export default App