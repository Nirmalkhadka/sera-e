import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import grammarExercises from '../data/grammarExercises'
import LevelSelector from '../components/LevelSelector'
import GrammarCard from '../components/GrammarCard'
import EnhancedGrammarSession from '../components/EnhancedGrammarSession'
import { FaToggleOn, FaToggleOff, FaStar, FaRocket, FaGraduationCap, FaLanguage, FaBook, FaTrophy, FaChartLine, FaFire, FaGem } from 'react-icons/fa'

function Grammar() {
  const { isDarkMode } = useTheme()
  const [selectedLevel, setSelectedLevel] = useState('A1')
  const [selectedExerciseId, setSelectedExerciseId] = useState(null)
  const [isEnhancedMode, setIsEnhancedMode] = useState(true)
  const [userProgress, setUserProgress] = useState({})
  
  // Filter exercises by selected level
  const exercisesForLevel = grammarExercises.filter(e => e.level === selectedLevel)
  const selectedExercise = grammarExercises.find(e => e.id === selectedExerciseId)

  const handleLevelChange = (level) => {
    setSelectedLevel(level)
    setSelectedExerciseId(null)
  }

  const handleSelectExercise = (id) => {
    setSelectedExerciseId(id)
  }

  const handleBackToExercises = () => {
    setSelectedExerciseId(null)
  }

  const handleExerciseComplete = (results) => {
    setUserProgress(prev => ({
      ...prev,
      [selectedExerciseId]: {
        score: results.score,
        time: results.time,
        streak: results.streak,
        completedAt: Date.now()
      }
    }))
  }

  // Calculate user statistics
  const completedExercises = Object.keys(userProgress).length
  const averageScore = completedExercises > 0 
    ? Math.round(Object.values(userProgress).reduce((sum, p) => sum + p.score, 0) / completedExercises)
    : 0
  const totalExercises = grammarExercises.length

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-primary'}`}>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              📚 Grammar Mastery
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
              Master English grammar with our world-class interactive exercises, real-time feedback, and comprehensive practice system.
            </p>
            
            {/* Mode Toggle */}
            <div className="flex items-center justify-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-300" />
                <span className="text-white font-medium">Basic Mode</span>
              </div>
              <button
                onClick={() => setIsEnhancedMode(!isEnhancedMode)}
                className="text-3xl text-white hover:text-yellow-300 transition-colors"
              >
                {isEnhancedMode ? <FaToggleOn /> : <FaToggleOff />}
              </button>
              <div className="flex items-center gap-2">
                <FaRocket className="text-purple-300" />
                <span className="text-white font-medium">Enhanced Mode</span>
              </div>
            </div>
            
            {isEnhancedMode && (
              <div className="mt-4 bg-green-500/20 backdrop-blur-sm rounded-lg p-3 max-w-2xl mx-auto">
                <p className="text-sm text-white/90">
                  🚀 Enhanced Mode: Interactive exercises, real-time feedback, progress tracking, achievements, and gamified learning!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Grammar Session */}
      {selectedExerciseId && selectedExercise && isEnhancedMode && (
        <EnhancedGrammarSession 
          exercise={selectedExercise} 
          onBack={handleBackToExercises}
          onComplete={handleExerciseComplete}
        />
      )}

      {/* Basic Grammar Mode or Exercise Selection */}
      {(!selectedExerciseId || !isEnhancedMode) && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <LevelSelector
            levels={[...new Set(grammarExercises.map(e => e.level))]}
            selectedLevel={selectedLevel}
            onChange={handleLevelChange}
            isDarkMode={isDarkMode}
          />

          {/* User Progress Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaBook className="text-green-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{exercisesForLevel.length}</div>
                  <div className="text-sm text-gray-600">Available Exercises</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaTrophy className="text-yellow-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-yellow-600">{completedExercises}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaChartLine className="text-blue-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{averageScore}%</div>
                  <div className="text-sm text-gray-600">Average Score</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-purple-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{selectedLevel}</div>
                  <div className="text-sm text-gray-600">Current Level</div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className={`mb-8 p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Overall Progress
              </h3>
              <span className="text-sm text-gray-600">
                {completedExercises}/{totalExercises} exercises completed
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(completedExercises / totalExercises) * 100}%` }}
              ></div>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              {Math.round((completedExercises / totalExercises) * 100)}% Complete
            </div>
          </div>

          {/* If no exercise selected, show list of exercises for the level */}
          {!selectedExerciseId && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  Choose a Grammar Exercise
                </h2>
                <div className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {exercisesForLevel.length} exercises available for {selectedLevel} level
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exercisesForLevel.map(exercise => (
                  <GrammarCard 
                    key={exercise.id} 
                    exercise={exercise} 
                    onSelect={handleSelectExercise}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Basic Grammar Mode */}
          {selectedExerciseId && selectedExercise && !isEnhancedMode && (
            <div className={`rounded-xl shadow-lg p-8 mb-8 mt-6 ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-4">
                <button
                  className="text-green-600 hover:underline font-medium"
                  onClick={handleBackToExercises}
                >
                  ← Back to exercises
                </button>
                <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                  <FaStar className="text-yellow-500" />
                  <span className="text-sm font-medium text-green-700">Basic Mode</span>
                </div>
              </div>
              
              <div className={`mb-6 p-4 rounded-lg ${isDarkMode ? 'bg-green-900/20' : 'bg-green-50'} border-l-4 border-green-500`}>
                <h3 className="font-bold text-lg text-green-800 mb-2">{selectedExercise.title}</h3>
                <p className="text-green-700 mb-3">{selectedExercise.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-green-600">
                  <span>📝 {selectedExercise.exercises.length} questions</span>
                  <span>⏰ {selectedExercise.timeLimit} minutes</span>
                  <span>📚 {selectedExercise.category}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Sample Question:</h4>
                <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <p className="mb-3">{selectedExercise.exercises[0].question}</p>
                  {selectedExercise.exercises[0].options && (
                    <div className="grid grid-cols-2 gap-2">
                      {selectedExercise.exercises[0].options.map((option, index) => (
                        <div key={index} className="p-2 border rounded text-sm">
                          {String.fromCharCode(65 + index)}. {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  💡 Tip: Switch to Enhanced Mode for interactive practice with real-time feedback!
                </div>
                <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all">
                  View All Questions
                </button>
              </div>
            </div>
          )}

          {/* Grammar Learning Resources */}
          <div className={`mt-12 p-8 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              📖 Grammar Learning Resources
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-green-600 mb-2">📚 Grammar Rules</h4>
                <p className="text-sm text-gray-600">Comprehensive grammar rules and explanations for all levels, from basic to advanced structures.</p>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-blue-600 mb-2">🎯 Interactive Practice</h4>
                <p className="text-sm text-gray-600">Engaging exercises with instant feedback, hints, and detailed explanations for every question.</p>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-purple-600 mb-2">🏆 Progress Tracking</h4>
                <p className="text-sm text-gray-600">Track your improvement with detailed analytics, achievements, and personalized learning paths.</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Master English Grammar?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Join thousands of students improving their grammar skills with our interactive platform
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Start Learning Today
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Grammar
