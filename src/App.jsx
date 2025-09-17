import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTheme } from './contexts/ThemeContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Grammar from './pages/Grammar'
import Vocabulary from './pages/Vocabulary'
import Reading from './pages/Reading'
import Writing from './pages/Writing'
import Speaking from './pages/Speaking'
import Listening from './pages/Listening'
import Games from './pages/Games'
import Worksheets from './pages/Worksheets'
import LessonPlans from './pages/LessonPlans'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import './App.css'
import AcademicDetail from './pages/AcademicDetail';
import FunctionalDetail from './pages/FunctionalDetail';

function App() {
  const { isDarkMode } = useTheme()

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/listening" element={<Listening />} />
            <Route path="/games" element={<Games />} />
            <Route path="/worksheets" element={<Worksheets />} />
            <Route path="/lesson-plans" element={<LessonPlans />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/academic/:slug" element={<AcademicDetail />} />
            <Route path="/functional-language/:slug" element={<FunctionalDetail />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
