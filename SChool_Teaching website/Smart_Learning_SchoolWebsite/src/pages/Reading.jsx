import React, { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import readingMaterials from '../data/readingMaterials'
import LevelSelector from '../components/LevelSelector'
import ReadingMaterial from '../components/ReadingMaterial'
import QuestionList from '../components/QuestionList'
import ScoreDisplay from '../components/ScoreDisplay'
import TipsSection from '../components/TipsSection'
import ReadingCard from '../components/ReadingCard'
import ReadingDetail from '../components/ReadingDetail'
import EnhancedReadingSession from '../components/EnhancedReadingSession'
import { FaToggleOn, FaToggleOff, FaStar, FaRocket } from 'react-icons/fa'

function Reading() {
  const { isDarkMode } = useTheme()
  const [selectedLevel, setSelectedLevel] = useState('A1')
  const [selectedReadingId, setSelectedReadingId] = useState(null)
  const [userAnswers, setUserAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [isEnhancedMode, setIsEnhancedMode] = useState(false)
  const selectedReading = readingMaterials.find(r => r.id === selectedId)

  // Filter readings by selected level
  const readingsForLevel = readingMaterials.filter(r => r.level === selectedLevel)
  const selectedMaterial = readingMaterials.find(r => r.id === selectedReadingId)

  const handleLevelChange = (level) => {
    setSelectedLevel(level)
    setSelectedReadingId(null)
    setUserAnswers({})
    setShowResults(false)
  }

  const handleSelectReading = (id) => {
    setSelectedReadingId(id)
    setUserAnswers({})
    setShowResults(false)
  }

  const handleBackToReadings = () => {
    setSelectedReadingId(null)
    setIsEnhancedMode(false)
    setUserAnswers({})
    setShowResults(false)
  }

  const handleAnswer = (qIdx, option) => {
    setUserAnswers(prev => ({ ...prev, [qIdx]: option }))
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  // Feedback logic
  let feedback = ""
  if (showResults && selectedMaterial) {
    const total = selectedMaterial.questions.length
    const correct = selectedMaterial.questions.filter((q, i) => userAnswers[i] === q.answer).length
    if (correct === total) feedback = "Excellent! You got all answers correct. 🎉"
    else if (correct >= total - 1) feedback = "Very good! Just a little more practice."
    else if (correct >= 1) feedback = "Keep practicing! Review the text and try again."
    else feedback = "Don't worry, read carefully and try again!"
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-primary'}`}>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              📖 Reading Comprehension
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
              Practice your reading skills with real-world topics and interactive questions.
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
              <div className="mt-4 bg-purple-500/20 backdrop-blur-sm rounded-lg p-3 max-w-2xl mx-auto">
                <p className="text-sm text-white/90">
                  🚀 Enhanced Mode: Click-to-translate, audio narration, progress tracking, and vocabulary building!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">
        <LevelSelector
          levels={[...new Set(readingMaterials.map(r => r.level))]}
          selectedLevel={selectedLevel}
          onChange={handleLevelChange}
          isDarkMode={isDarkMode}
        />

        {/* If no reading selected, show list of readings for the level */}
        {!selectedReadingId && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Choose a Reading</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {readingsForLevel.map(reading => (
                <ReadingCard key={reading.id} reading={reading} onSelect={handleSelectReading} />
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Reading Session */}
        {selectedReadingId && selectedMaterial && isEnhancedMode && (
          <EnhancedReadingSession 
            material={selectedMaterial} 
            onBack={handleBackToReadings}
          />
        )}

        {/* Basic Reading Mode */}
        {selectedReadingId && selectedMaterial && !isEnhancedMode && (
          <div className={`rounded-xl shadow-lg p-8 mb-8 mt-6 ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-4">
              <button
                className="text-blue-600 hover:underline font-medium"
                onClick={handleBackToReadings}
              >
                ← Back to readings
              </button>
              <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                <FaStar className="text-yellow-500" />
                <span className="text-sm font-medium text-blue-700">Basic Mode</span>
              </div>
            </div>
            <ReadingMaterial title={selectedMaterial.title} text={selectedMaterial.text} />
            <QuestionList
              questions={selectedMaterial.questions}
              userAnswers={userAnswers}
              showResults={showResults}
              onAnswer={handleAnswer}
              isDarkMode={isDarkMode}
            />
            {!showResults && (
              <button
                className="mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-bold hover:from-green-600 hover:to-blue-600 transition-all"
                onClick={handleSubmit}
                disabled={Object.keys(userAnswers).length < selectedMaterial.questions.length}
              >
                Check Answers
              </button>
            )}
            {showResults && (
              <>
                <ScoreDisplay questions={selectedMaterial.questions} userAnswers={userAnswers} />
                <div className="mt-4 text-center text-lg font-semibold text-blue-700">{feedback}</div>
                <button
                  className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-bold"
                  onClick={() => {
                    setUserAnswers({})
                    setShowResults(false)
                  }}
                >
                  Try Again
                </button>
              </>
            )}
          </div>
        )}

        <TipsSection isDarkMode={isDarkMode} />
      </div>
    </div>
  )
}

export default Reading