import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import {
  FaPlay, FaPause, FaStop, FaCheck, FaTimes, FaLightbulb,
  FaClock, FaEye, FaBook, FaStar, FaChartLine, FaTrophy,
  FaRocket, FaLanguage, FaTachometerAlt, FaHeart, FaEdit,
  FaCheckCircle, FaExclamationTriangle, FaGraduationCap,
  FaBullseye, FaAward, FaFire, FaGem, FaThumbsUp, FaRedo
} from 'react-icons/fa'

const EnhancedGrammarSession = ({ exercise, onBack, onComplete }) => {
  const { isDarkMode } = useTheme()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState({})
  const [showFeedback, setShowFeedback] = useState(false)
  const [sessionTime, setSessionTime] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(true)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [hints, setHints] = useState({})
  const [showExplanation, setShowExplanation] = useState({})
  const [sessionCompleted, setSessionCompleted] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  const [achievements, setAchievements] = useState([])

  const timerRef = useRef(null)
  const currentQuestion = exercise.exercises[currentQuestionIndex]
  const totalQuestions = exercise.exercises.length
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100

  // Timer functionality
  useEffect(() => {
    if (isTimerRunning && !sessionCompleted) {
      timerRef.current = setInterval(() => {
        setSessionTime(prev => prev + 1)
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isTimerRunning, sessionCompleted])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswer = (answer) => {
    const questionId = currentQuestion.id
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }))

    const isCorrect = answer === currentQuestion.correct
    if (isCorrect) {
      setScore(prev => prev + 10)
      setStreak(prev => prev + 1)
      checkAchievements(streak + 1)
    } else {
      setStreak(0)
    }

    setShowFeedback(true)
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1)
        setShowFeedback(false)
        setShowExplanation({})
      } else {
        completeSession()
      }
    }, 3000)
  }

  const checkAchievements = (currentStreak) => {
    const newAchievements = []
    if (currentStreak === 3) newAchievements.push('🔥 Hot Streak!')
    if (currentStreak === 5) newAchievements.push('⚡ Lightning Fast!')
    if (score >= 50) newAchievements.push('🌟 Grammar Star!')
    if (sessionTime <= exercise.timeLimit * 60) newAchievements.push('⏰ Speed Demon!')

    setAchievements(prev => [...prev, ...newAchievements])
  }

  const completeSession = () => {
    setSessionCompleted(true)
    setIsTimerRunning(false)
    const finalScore = Math.round((score / (totalQuestions * 10)) * 100)
    onComplete && onComplete({ score: finalScore, time: sessionTime, streak })
  }

  const showHint = (questionId) => {
    setHints(prev => ({ ...prev, [questionId]: true }))
  }

  const toggleExplanation = (questionId) => {
    setShowExplanation(prev => ({ ...prev, [questionId]: !prev[questionId] }))
  }

  const restartSession = () => {
    setCurrentQuestionIndex(0)
    setUserAnswers({})
    setShowFeedback(false)
    setSessionTime(0)
    setIsTimerRunning(true)
    setScore(0)
    setStreak(0)
    setHints({})
    setShowExplanation({})
    setSessionCompleted(false)
    setAchievements([])
  }

  const getScoreColor = () => {
    const percentage = (score / (totalQuestions * 10)) * 100
    if (percentage >= 80) return 'text-green-500'
    if (percentage >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  const renderExerciseContent = () => {
    switch (exercise.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswer(option)}
                  disabled={showFeedback}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${showFeedback
                    ? option === currentQuestion.correct
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : userAnswers[currentQuestion.id] === option
                        ? 'border-red-500 bg-red-50 text-red-800'
                        : 'border-gray-300 bg-gray-50'
                    : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                    }`}
                >
                  <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                </button>
              ))}
            </div>
          </div>
        )

      case 'fill-in-the-blank':
        return (
          <div className="space-y-4">
            <div className="text-lg leading-relaxed">
              {currentQuestion.question.split('_____').map((part, index, array) => (
                <span key={index}>
                  {part}
                  {index < array.length - 1 && (
                    <input
                      type="text"
                      className={`mx-2 px-3 py-1 border-b-2 bg-transparent focus:outline-none ${showFeedback
                        ? userAnswers[currentQuestion.id] === currentQuestion.correct
                          ? 'border-green-500 text-green-600'
                          : 'border-red-500 text-red-600'
                        : 'border-blue-500'
                        }`}
                      placeholder="..."
                      value={userAnswers[currentQuestion.id] || ''}
                      onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                      onKeyPress={(e) => e.key === 'Enter' && !showFeedback && handleAnswer(userAnswers[currentQuestion.id])}
                      disabled={showFeedback}
                    />
                  )}
                </span>
              ))}
            </div>
            {!showFeedback && (
              <button
                onClick={() => handleAnswer(userAnswers[currentQuestion.id])}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                disabled={!userAnswers[currentQuestion.id]}
              >
                Submit Answer
              </button>
            )}
          </div>
        )

      default:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswer(option)}
                  disabled={showFeedback}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${showFeedback
                    ? option === currentQuestion.correct
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : userAnswers[currentQuestion.id] === option
                        ? 'border-red-500 bg-red-50 text-red-800'
                        : 'border-gray-300 bg-gray-50'
                    : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )
    }
  }

  if (sessionCompleted) {
    const finalPercentage = Math.round((score / (totalQuestions * 10)) * 100)
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 to-blue-100'}`}>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className={`rounded-2xl shadow-xl p-8 text-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl font-bold mb-4 text-green-600">Session Complete!</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <FaTrophy className="text-4xl text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">{finalPercentage}%</div>
                <div className="text-sm text-gray-600">Final Score</div>
              </div>
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <FaClock className="text-4xl text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">{formatTime(sessionTime)}</div>
                <div className="text-sm text-gray-600">Time Taken</div>
              </div>
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <FaFire className="text-4xl text-red-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">{streak}</div>
                <div className="text-sm text-gray-600">Best Streak</div>
              </div>
            </div>

            {achievements.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">🏆 Achievements Unlocked!</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {achievements.map((achievement, index) => (
                    <span key={index} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-center gap-4">
              <button
                onClick={restartSession}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <FaRedo /> Try Again
              </button>
              <button
                onClick={onBack}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Back to Exercises
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 to-blue-100'}`}>
      {/* Compact Header */}
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border-b`}>
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className={`flex items-center gap-2 px-3 py-1 rounded-lg transition-colors ${isDarkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <div className="text-center flex-1 mx-4">
              <h1 className={`text-base font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {exercise.title}
              </h1>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${exercise.level === 'A1' ? 'bg-green-100 text-green-700' :
                  exercise.level === 'A2' ? 'bg-blue-100 text-blue-700' :
                    exercise.level === 'B1' ? 'bg-yellow-100 text-yellow-700' :
                      exercise.level === 'B2' ? 'bg-orange-100 text-orange-700' :
                        'bg-purple-100 text-purple-700'
                  }`}>
                  {exercise.level}
                </span>
                <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {currentQuestionIndex + 1}/{totalQuestions}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <FaClock className="text-blue-500" />
              <span className={`font-mono ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {formatTime(sessionTime)}
              </span>
            </div>
          </div>

          {/* Compact Progress Bar */}
          <div className="mt-2">
            <div className={`w-full h-1.5 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="bg-gradient-to-r from-green-500 to-blue-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Compact Layout */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className={`rounded-xl shadow-lg p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {/* Question */}
          <div className="mb-6">
            <h2 className={`text-xl font-semibold mb-4 leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentQuestion.question}
            </h2>

            {/* Answer Options */}
            <div className="space-y-3 mb-6">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswer(option)}
                  disabled={showFeedback}
                  className={`w-full p-3 text-left rounded-lg border-2 transition-all duration-200 ${showFeedback
                    ? option === currentQuestion.correct
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : userAnswers[currentQuestion.id] === option
                        ? 'border-red-500 bg-red-50 text-red-800'
                        : isDarkMode ? 'border-gray-600 bg-gray-700 text-gray-300' : 'border-gray-200 bg-gray-50 text-gray-600'
                    : isDarkMode
                      ? 'border-gray-600 bg-gray-700 text-white hover:border-blue-500 hover:bg-gray-600'
                      : 'border-gray-200 bg-white text-gray-900 hover:border-blue-500 hover:bg-blue-50'
                    }`}
                >
                  <div className="flex items-center">
                    <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-sm font-semibold mr-3">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div className={`p-3 rounded-lg mb-4 ${userAnswers[currentQuestion.id] === currentQuestion.correct
                ? isDarkMode ? 'bg-green-900/30 border border-green-600' : 'bg-green-50 border border-green-200'
                : isDarkMode ? 'bg-red-900/30 border border-red-600' : 'bg-red-50 border border-red-200'
                }`}>
                <div className="flex items-center gap-2 mb-1">
                  {userAnswers[currentQuestion.id] === currentQuestion.correct ? (
                    <FaCheckCircle className="text-green-600" />
                  ) : (
                    <FaTimes className="text-red-600" />
                  )}
                  <span className={`font-semibold ${userAnswers[currentQuestion.id] === currentQuestion.correct
                    ? 'text-green-700'
                    : 'text-red-700'
                    }`}>
                    {userAnswers[currentQuestion.id] === currentQuestion.correct ? 'Correct!' : 'Incorrect'}
                  </span>
                </div>
                <p className={`text-sm ${userAnswers[currentQuestion.id] === currentQuestion.correct
                  ? isDarkMode ? 'text-green-300' : 'text-green-700'
                  : isDarkMode ? 'text-red-300' : 'text-red-700'
                  }`}>
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Hint */}
            {!showFeedback && (
              <div className="text-center">
                {!hints[currentQuestion.id] ? (
                  <button
                    onClick={() => showHint(currentQuestion.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode
                      ? 'text-blue-400 hover:text-blue-300 hover:bg-gray-700'
                      : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
                      }`}
                  >
                    <FaLightbulb />
                    Need a hint?
                  </button>
                ) : (
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-blue-900/30 border border-blue-600' : 'bg-blue-50 border border-blue-200'}`}>
                    <p className={`text-sm ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                      💡 {currentQuestion.hint}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancedGrammarSession
