
import { useState, useEffect } from 'react'
import MegaMenu from './MegaMenu';
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  // State for which mega menu is open
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const location = useLocation()
  const { isDarkMode, toggleTheme } = useTheme()

  // Handle scroll to show/hide sticky navigation
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 150) // Show sticky nav after scrolling 150px
      
      // Close mobile menu when scrolling
      if (isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMenuOpen])

  const topNavItems = [
    { name: 'Become an Affiliate', path: '/affiliate' },
    { name: 'Help', path: '/help' },
    { name: 'About Us', path: '/about' }
  ]

  // Mega menu categories
  const megaMenuItems = [
    { name: 'Grammar', path: '/grammar' },
    { name: 'Parts of Speech', path: '/parts-of-speech' },
    { name: 'Functional Language', path: '/functional-language' },
    { name: 'Vocabulary', path: '/vocabulary' },
    { name: 'Academic English', path: '/academic-english' },
    { name: 'Business English', path: '/business-english' },
    { name: 'Games', path: '/games' },
    { name: 'Ideas', path: '/ideas' }
  ];

  const isActive = (path) => location.pathname === path

  return (
    <>
    <header className={`relative z-40 shadow-lg ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Top Bar */}
      <div className="py-3 text-sm border-b bg-gray-900 text-gray-300 border-gray-700">
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="font-medium text-white">+977 9802265464</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="font-medium text-white">contact@sera.com.np</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              {topNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="font-medium text-sm transition-all duration-200 text-gray-400 hover:text-white"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-gray-800">
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="w-20 h-14 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="w-20 h-20 object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="font-bold text-2xl leading-tight text-white">
                  <span className="text-red-500">SERA</span>{' '}
                  <span className="text-blue-400">English</span>
                </div>
                <div className="text-sm font-medium text-gray-400">
                  Express Learning Platform
                </div>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-3xl mx-12">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search lessons, grammar, vocabulary..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-700 border-gray-600 text-white placeholder-gray-400 hover:border-gray-500"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Auth Buttons & Actions */}
            <div className="flex items-center">
              {/* Auth Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="font-semibold transition-all duration-200 px-4 py-2 rounded-lg border-2 text-blue-400 border-blue-400 hover:bg-blue-400 hover:text-gray-900"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-5 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Register
                </Link>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg transition-all duration-200 hover:bg-gray-700 text-yellow-400 bg-gray-700/50 mx-2"
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg transition-all duration-200 hover:bg-gray-700 text-gray-300 bg-gray-700/50"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mega Menu Navigation Bar */}
      <div className="border-t bg-gray-800 border-gray-700">
        <div className="max-w-8xl mx-auto px-6 lg:px-32">
          <nav className="flex space-x-3 overflow-x-auto scrollbar-hide relative">
            {megaMenuItems.map((item) => (
              <div
                key={item.path}
                className="relative inline-block"
                onMouseEnter={() => setActiveMegaMenu(item.name)}
                onMouseLeave={e => {
                  // Only close if mouse leaves both button and dropdown
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveMegaMenu(null);
                  }
                }}
              >
                <button
                  type="button"
                  className={`py-4 px-5 text-sm font-semibold whitespace-nowrap transition-all duration-200 rounded-t-lg relative focus:outline-none ${activeMegaMenu === item.name
                    ? 'bg-white text-blue-700 shadow font-bold'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                  tabIndex={0}
                  aria-haspopup="true"
                  aria-expanded={activeMegaMenu === item.name}
                >
                  {item.name}
                  {activeMegaMenu === item.name && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></div>
                  )}
                </button>
                {activeMegaMenu === item.name && (
                  <div className="z-50">
                    <MegaMenu activeCategory={item.name} onClose={() => setActiveMegaMenu(null)} />
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>


      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-gray-800 border-t border-gray-700 shadow-lg">
          <div className="px-6 py-4 space-y-4">
            {/* Mobile Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search lessons, grammar, vocabulary..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Mobile Auth Buttons */}
            <div className="flex space-x-3">
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 text-center py-2 px-4 text-sm font-semibold rounded-lg border-2 transition-all duration-200 text-blue-400 border-blue-400 hover:bg-blue-400 hover:text-gray-900"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 text-center bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-2 px-4 text-sm font-semibold rounded-lg transition-all duration-200"
              >
                Register
              </Link>
            </div>

            {/* Mobile Navigation */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {mainNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 text-sm font-semibold rounded-xl transition-all duration-200 text-center ${isActive(item.path)
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white bg-gray-700/50'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>

    {/* Sticky Navigation Bar (appears on scroll) */}
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out transform ${
      isScrolled ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    } bg-gray-800/95 backdrop-blur-sm border-b border-gray-700 shadow-xl`}>
      <div className="max-w-8xl mx-auto px-6 lg:px-32">
        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1 py-2">
            {megaMenuItems.map((item) => (
              <Link
                key={`sticky-${item.path}`}
                to={item.path}
                className={`py-3 px-4 text-sm font-semibold whitespace-nowrap transition-all duration-300 rounded-lg relative ${isActive(item.path)
                    ? 'bg-blue-600/20 text-blue-400 shadow-sm'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                  }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full"></div>
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile: Compact Logo + Menu Button */}
          <div className="lg:hidden flex items-center justify-between w-full py-2">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-lg text-white">
                <span className="text-red-500">SERA</span>{' '}
                <span className="text-blue-400">English</span>
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg transition-all duration-200 hover:bg-gray-700/50 text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu for Sticky Navigation */}
      {isMenuOpen && isScrolled && (
        <div className="lg:hidden bg-gray-800/95 backdrop-blur-sm border-t border-gray-700">
          <div className="px-6 py-4">
            <div className="grid grid-cols-2 gap-2">
              {megaMenuItems.map((item) => (
                <Link
                  key={`sticky-mobile-${item.path}`}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 text-sm font-semibold rounded-lg transition-all duration-200 text-center ${isActive(item.path)
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white bg-gray-700/30'
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  )
}

export default Header
