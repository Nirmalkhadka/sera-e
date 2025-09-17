import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { 
  FaPlay, FaPause, FaStop, FaVolumeUp, FaBookmark, FaRegBookmark,
  FaClock, FaEye, FaBook, FaStar, FaChartLine, FaLightbulb,
  FaHeadphones, FaLanguage, FaTachometerAlt, FaHeart
} from 'react-icons/fa'

const EnhancedReadingSession = ({ material, onBack }) => {
  const { isDarkMode } = useTheme()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentWord, setCurrentWord] = useState(null)
  const [readingSpeed, setReadingSpeed] = useState(1)
  const [savedWords, setSavedWords] = useState([])
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [readingTime, setReadingTime] = useState(0)
  const [wordsRead, setWordsRead] = useState(0)
  const [showTooltip, setShowTooltip] = useState(false)
  const [tooltipData, setTooltipData] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [highlightedWords, setHighlightedWords] = useState(new Set())
  const [readingProgress, setReadingProgress] = useState(0)
  const [focusMode, setFocusMode] = useState(false)
  
  const speechRef = useRef(null)
  const timerRef = useRef(null)
  const textRef = useRef(null)

  // Start reading timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setReadingTime(prev => prev + 1)
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel()
      }
    }
  }, [])

  // Calculate reading statistics
  const totalWords = material.text.split(' ').length
  const wordsPerMinute = readingTime > 0 ? Math.round((wordsRead / readingTime) * 60) : 0
  const estimatedReadingTime = Math.ceil(totalWords / 200) // Average reading speed

  // Text-to-Speech functionality
  const handlePlayPause = () => {
    if ('speechSynthesis' in window) {
      if (isPlaying) {
        speechSynthesis.pause()
        setIsPlaying(false)
      } else {
        if (speechSynthesis.paused) {
          speechSynthesis.resume()
        } else {
          const utterance = new SpeechSynthesisUtterance(material.text)
          utterance.rate = readingSpeed
          utterance.onend = () => setIsPlaying(false)
          speechSynthesis.speak(utterance)
          speechRef.current = utterance
        }
        setIsPlaying(true)
      }
    }
  }

  const handleStop = () => {
    speechSynthesis.cancel()
    setIsPlaying(false)
  }

  // Word click handler for translation and definition
  const handleWordClick = (word, event) => {
    const cleanWord = word.replace(/[.,!?;:]/g, '').toLowerCase()
    const glossaryItem = material.glossary?.find(item => 
      item.word.toLowerCase() === cleanWord
    )

    if (glossaryItem) {
      const rect = event.target.getBoundingClientRect()
      setTooltipPosition({
        x: rect.left + rect.width / 2,
        y: rect.top - 10
      })
      setTooltipData({
        word: glossaryItem.word,
        meaning: glossaryItem.meaning,
        pronunciation: `/${cleanWord}/`, // Simplified pronunciation
        nepaliTranslation: getSimpleTranslation(cleanWord)
      })
      setShowTooltip(true)
      setCurrentWord(cleanWord)
    }
  }

  // Simple translation mapping (can be expanded)
  const getSimpleTranslation = (word) => {
    const translations = {
      'family': 'परिवार',
      'doctor': 'डाक्टर',
      'teacher': 'शिक्षक',
      'school': 'विद्यालय',
      'house': 'घर',
      'city': 'शहर',
      'rainbow': 'इन्द्रेणी',
      'happiness': 'खुशी',
      'hope': 'आशा'
    }
    return translations[word] || 'अनुवाद उपलब्ध छैन'
  }

  // Save word to vocabulary
  const saveWord = (word) => {
    if (!savedWords.includes(word)) {
      setSavedWords(prev => [...prev, word])
      setHighlightedWords(prev => new Set([...prev, word]))
    }
  }

  // Render interactive text
  const renderInteractiveText = () => {
    return material.text.split(' ').map((word, index) => {
      const cleanWord = word.replace(/[.,!?;:]/g, '').toLowerCase()
      const isHighlighted = highlightedWords.has(cleanWord)
      const hasDefinition = material.glossary?.some(item => 
        item.word.toLowerCase() === cleanWord
      )

      return (
        <span
          key={index}
          className={`
            inline-block mr-1 mb-1 px-1 py-0.5 rounded cursor-pointer transition-all duration-200
            ${hasDefinition ? 'hover:bg-blue-200 hover:text-blue-800 border-b border-blue-300' : ''}
            ${isHighlighted ? 'bg-yellow-200 text-yellow-800' : ''}
            ${currentWord === cleanWord ? 'bg-green-200 text-green-800' : ''}
          `}
          onClick={(e) => hasDefinition && handleWordClick(word, e)}
          onMouseEnter={() => {
            if (hasDefinition) {
              setWordsRead(prev => Math.max(prev, index + 1))
              setReadingProgress((index + 1) / material.text.split(' ').length * 100)
            }
          }}
        >
          {word}
        </span>
      )
    })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      {/* Header with controls */}
      <div className={`sticky top-0 z-10 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-b`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Back to Readings
              </button>
              <div className="flex items-center gap-2">
                <FaBook className="text-blue-600" />
                <span className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {material.title}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  material.level === 'A1' ? 'bg-green-100 text-green-800' :
                  material.level === 'A2' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {material.level}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Audio Controls */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                <button
                  onClick={handlePlayPause}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>
                <button
                  onClick={handleStop}
                  className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <FaStop />
                </button>
                <div className="flex items-center gap-2">
                  <FaTachometerAlt className="text-gray-600" />
                  <select
                    value={readingSpeed}
                    onChange={(e) => setReadingSpeed(parseFloat(e.target.value))}
                    className="bg-white border rounded px-2 py-1 text-sm"
                  >
                    <option value={0.5}>0.5x</option>
                    <option value={0.75}>0.75x</option>
                    <option value={1}>1x</option>
                    <option value={1.25}>1.25x</option>
                    <option value={1.5}>1.5x</option>
                  </select>
                </div>
              </div>

              {/* Bookmark */}
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-colors ${
                  isBookmarked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                } hover:bg-red-200`}
              >
                {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
              </button>

              {/* Focus Mode */}
              <button
                onClick={() => setFocusMode(!focusMode)}
                className={`p-2 rounded-lg transition-colors ${
                  focusMode ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
                } hover:bg-purple-200`}
              >
                <FaEye />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Reading Progress</span>
              <span>{Math.round(readingProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${readingProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Reading Area */}
          <div className="lg:col-span-3">
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} ${focusMode ? 'lg:col-span-4' : ''}`}>
              {/* Reading Instructions */}
              <div className={`mb-6 p-4 rounded-lg ${isDarkMode ? 'bg-blue-900/20' : 'bg-blue-50'} border-l-4 border-blue-500`}>
                <div className="flex items-center gap-2 mb-2">
                  <FaLightbulb className="text-blue-600" />
                  <span className="font-semibold text-blue-800">Enhanced Reading Mode</span>
                </div>
                <p className="text-sm text-blue-700">
                  Click on highlighted words for definitions and translations. Use audio controls to listen along.
                </p>
              </div>

              {/* Reading Text */}
              <div 
                ref={textRef}
                className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-100' : 'text-gray-800'} ${focusMode ? 'text-xl' : ''}`}
                style={{ lineHeight: '2' }}
              >
                {renderInteractiveText()}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          {!focusMode && (
            <div className="space-y-6">
              {/* Reading Statistics */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaChartLine className="text-green-600" />
                  Reading Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold">{formatTime(readingTime)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Words:</span>
                    <span className="font-semibold">{wordsRead}/{totalWords}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">WPM:</span>
                    <span className="font-semibold">{wordsPerMinute}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Est. Time:</span>
                    <span className="font-semibold">{estimatedReadingTime}m</span>
                  </div>
                </div>
              </div>

              {/* Saved Words */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaHeart className="text-red-600" />
                  Saved Words ({savedWords.length})
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {savedWords.map((word, index) => (
                    <div key={index} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                      {word}
                    </div>
                  ))}
                  {savedWords.length === 0 && (
                    <p className="text-gray-500 text-sm">Click on words to save them to your vocabulary!</p>
                  )}
                </div>
              </div>

              {/* Quick Glossary */}
              {material.glossary && (
                <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <FaLanguage className="text-purple-600" />
                    Quick Glossary
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {material.glossary.map((item, index) => (
                      <div key={index} className="border-b border-gray-200 pb-2">
                        <div className="font-semibold text-blue-600">{item.word}</div>
                        <div className="text-sm text-gray-600">{item.meaning}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tooltip */}
      {showTooltip && tooltipData && (
        <div 
          className="fixed z-50 bg-black text-white p-4 rounded-lg shadow-xl max-w-xs"
          style={{
            left: tooltipPosition.x - 150,
            top: tooltipPosition.y - 120,
            transform: 'translateX(-50%)'
          }}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <div className="font-bold text-lg mb-2">{tooltipData.word}</div>
          <div className="text-sm mb-2">{tooltipData.pronunciation}</div>
          <div className="text-sm mb-2">{tooltipData.meaning}</div>
          <div className="text-sm text-blue-300 mb-3">Nepali: {tooltipData.nepaliTranslation}</div>
          <button
            onClick={() => {
              saveWord(tooltipData.word)
              setShowTooltip(false)
            }}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-colors"
          >
            Save Word
          </button>
        </div>
      )}
    </div>
  )
}

export default EnhancedReadingSession