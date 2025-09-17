import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { 
  FaPlay, FaPause, FaStop, FaSave, FaDownload, FaUpload,
  FaClock, FaEye, FaBook, FaStar, FaChartLine, FaLightbulb,
  FaSpellCheck, FaLanguage, FaTachometerAlt, FaHeart, FaEdit,
  FaFileAlt, FaCheckCircle, FaExclamationTriangle, FaRocket,
  FaGraduationCap, FaBullseye, FaAward
} from 'react-icons/fa'

const EnhancedWritingSession = ({ prompt, onBack }) => {
  const { isDarkMode } = useTheme()
  const [userText, setUserText] = useState('')
  const [writingTime, setWritingTime] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [wordCount, setWordCount] = useState(0)
  const [characterCount, setCharacterCount] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [focusMode, setFocusMode] = useState(false)
  const [autoSave, setAutoSave] = useState(true)
  const [suggestions, setSuggestions] = useState([])
  const [writingProgress, setWritingProgress] = useState(0)
  
  const timerRef = useRef(null)
  const textareaRef = useRef(null)

  // Start/stop timer
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setWritingTime(prev => prev + 1)
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isTimerRunning])

  // Update counts and progress
  useEffect(() => {
    const words = userText.trim() ? userText.trim().split(/\s+/).length : 0
    setWordCount(words)
    setCharacterCount(userText.length)
    
    const progress = Math.min((words / prompt.wordCount.max) * 100, 100)
    setWritingProgress(progress)
    
    if (words >= prompt.wordCount.min && !isCompleted) {
      setIsCompleted(true)
      generateFeedback()
    }
  }, [userText, prompt.wordCount, isCompleted])

  // Auto-save functionality
  useEffect(() => {
    if (autoSave && userText) {
      const saveData = {
        promptId: prompt.id,
        text: userText,
        timestamp: Date.now()
      }
      localStorage.setItem('writingDraft', JSON.stringify(saveData))
    }
  }, [userText, autoSave, prompt.id])

  const startTimer = () => setIsTimerRunning(true)
  const pauseTimer = () => setIsTimerRunning(false)
  const resetTimer = () => {
    setIsTimerRunning(false)
    setWritingTime(0)
  }

  const generateFeedback = () => {
    const words = wordCount
    const targetMin = prompt.wordCount.min
    const targetMax = prompt.wordCount.max
    
    let score = 0
    let comments = []
    
    // Word count assessment
    if (words >= targetMin && words <= targetMax) {
      score += 25
      comments.push('✅ Excellent word count!')
    } else if (words < targetMin) {
      comments.push('⚠️ Try to write a bit more to meet the minimum word count.')
    } else {
      comments.push('⚠️ Consider being more concise to stay within the word limit.')
    }
    
    // Basic content analysis
    const sentences = userText.split(/[.!?]+/).filter(s => s.trim().length > 0)
    if (sentences.length >= 3) {
      score += 25
      comments.push('✅ Good sentence variety!')
    }
    
    // Vocabulary diversity
    const uniqueWords = new Set(userText.toLowerCase().split(/\s+/))
    const diversity = uniqueWords.size / words
    if (diversity > 0.7) {
      score += 25
      comments.push('✅ Great vocabulary diversity!')
    }
    
    // Structure check
    if (userText.includes('\n\n') || userText.length > 200) {
      score += 25
      comments.push('✅ Well-organized structure!')
    }
    
    setFeedback({ score, comments })
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getProgressColor = () => {
    if (writingProgress < 30) return 'from-red-500 to-orange-500'
    if (writingProgress < 70) return 'from-yellow-500 to-orange-500'
    return 'from-green-500 to-blue-500'
  }

  const saveToFile = () => {
    const element = document.createElement('a')
    const file = new Blob([userText], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `${prompt.title.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-gray-50 to-gray-100'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-10 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border-b`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-black hover:text-gray-700 font-medium"
              >
                ← Back to Prompts
              </button>
              <div className="flex items-center gap-2">
                <FaEdit className="text-black" />
                <span className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {prompt.title}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  prompt.level === 'A1' ? 'bg-green-100 text-green-800' :
                  prompt.level === 'A2' ? 'bg-blue-100 text-blue-800' :
                  prompt.level === 'B1' ? 'bg-yellow-100 text-yellow-800' :
                  prompt.level === 'B2' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-black'
                }`}>
                  {prompt.level} - {prompt.difficulty}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Timer Controls */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                <button
                  onClick={isTimerRunning ? pauseTimer : startTimer}
                  className="p-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  {isTimerRunning ? <FaPause /> : <FaPlay />}
                </button>
                <button
                  onClick={resetTimer}
                  className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <FaStop />
                </button>
                <div className="flex items-center gap-2">
                  <FaClock className="text-gray-600" />
                  <span className="font-mono text-sm">{formatTime(writingTime)}</span>
                  <span className="text-xs text-gray-500">/ {prompt.timeLimit}m</span>
                </div>
              </div>

              {/* Save Controls */}
              <button
                onClick={saveToFile}
                className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
              >
                <FaDownload />
              </button>

              {/* Focus Mode */}
              <button
                onClick={() => setFocusMode(!focusMode)}
                className={`p-2 rounded-lg transition-colors ${
                  focusMode ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                } hover:bg-blue-200`}
              >
                <FaEye />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Writing Progress</span>
              <span>{wordCount}/{prompt.wordCount.max} words ({Math.round(writingProgress)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`bg-gradient-to-r ${getProgressColor()} h-2 rounded-full transition-all duration-300`}
                style={{ width: `${writingProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Writing Area */}
          <div className="lg:col-span-3">
            <div className={`rounded-2xl shadow-xl p-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} ${focusMode ? 'lg:col-span-4' : ''}`}>
              {/* Prompt Display */}
              <div className={`mb-6 p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} border-l-4 border-black`}>
                <div className="flex items-center gap-2 mb-2">
                  <FaLightbulb className="text-black" />
                  <span className="font-semibold text-black">Writing Prompt</span>
                </div>
                <p className="text-gray-700 mb-3">{prompt.prompt}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <FaBullseye className="text-black" />
                    {prompt.wordCount.min}-{prompt.wordCount.max} words
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-black" />
                    {prompt.timeLimit} minutes
                  </span>
                  <span className="flex items-center gap-1">
                    <FaFileAlt className="text-black" />
                    {prompt.type}
                  </span>
                </div>
              </div>

              {/* Writing Area */}
              <div className="mb-6">
                <textarea
                  ref={textareaRef}
                  value={userText}
                  onChange={(e) => setUserText(e.target.value)}
                  placeholder="Start writing here..."
                  className={`w-full h-96 p-4 border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-black ${
                    isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-800 border-gray-300'
                  } ${focusMode ? 'h-[500px]' : ''}`}
                  style={{ lineHeight: '1.8', fontSize: '16px' }}
                />
              </div>

              {/* Writing Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="text-sm text-gray-600">Words</div>
                  <div className="text-xl font-bold text-black">{wordCount}</div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="text-sm text-gray-600">Characters</div>
                  <div className="text-xl font-bold text-blue-600">{characterCount}</div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="text-sm text-gray-600">Time</div>
                  <div className="text-xl font-bold text-green-600">{formatTime(writingTime)}</div>
                </div>
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="text-sm text-gray-600">Progress</div>
                  <div className="text-xl font-bold text-orange-600">{Math.round(writingProgress)}%</div>
                </div>
              </div>

              {/* Feedback Section */}
              {feedback && (
                <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-green-900/20' : 'bg-green-50'} border-l-4 border-green-500`}>
                  <div className="flex items-center gap-2 mb-3">
                    <FaAward className="text-green-600" />
                    <span className="font-semibold text-green-800">Writing Assessment</span>
                    <span className="ml-auto text-2xl font-bold text-green-600">{feedback.score}/100</span>
                  </div>
                  <div className="space-y-2">
                    {feedback.comments.map((comment, index) => (
                      <p key={index} className="text-green-700">{comment}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          {!focusMode && (
            <div className="space-y-6">
              {/* Writing Tips */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaLightbulb className="text-yellow-600" />
                  Writing Tips
                </h3>
                <div className="space-y-2">
                  {prompt.tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Vocabulary */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaLanguage className="text-blue-600" />
                  Key Vocabulary
                </h3>
                <div className="flex flex-wrap gap-2">
                  {prompt.keyVocabulary.map((word, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sample Sentences */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaBook className="text-black" />
                  Sample Sentences
                </h3>
                <div className="space-y-2">
                  {prompt.sampleSentences.map((sentence, index) => (
                    <p key={index} className="text-sm text-gray-600 italic border-l-2 border-gray-300 pl-3">
                      "{sentence}"
                    </p>
                  ))}
                </div>
              </div>

              {/* Rubric */}
              <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <FaGraduationCap className="text-green-600" />
                  Assessment Rubric
                </h3>
                <div className="space-y-3">
                  {Object.entries(prompt.rubric).map(([category, description]) => (
                    <div key={category}>
                      <div className="font-semibold text-sm capitalize text-gray-700">{category}</div>
                      <div className="text-xs text-gray-600">{description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EnhancedWritingSession
