import React, { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import writingPrompts from '../data/writingPrompts'
import LevelSelector from '../components/LevelSelector'
import WritingCard from '../components/WritingCard'
import EnhancedWritingSession from '../components/EnhancedWritingSession'
import { FaToggleOn, FaToggleOff, FaStar, FaRocket, FaEdit, FaPen } from 'react-icons/fa'

function Writing() {
  const { isDarkMode } = useTheme()
  const [selectedLevel, setSelectedLevel] = useState('A1')
  const [selectedPromptId, setSelectedPromptId] = useState(null)
  const [isEnhancedMode, setIsEnhancedMode] = useState(true)

  // Filter prompts by selected level
  const promptsForLevel = writingPrompts.filter(p => p.level === selectedLevel)
  const selectedPrompt = writingPrompts.find(p => p.id === selectedPromptId)

  const handleLevelChange = (level) => {
    setSelectedLevel(level)
    setSelectedPromptId(null)
  }

  const handleSelectPrompt = (id) => {
    setSelectedPromptId(id)
  }

  const handleBackToPrompts = () => {
    setSelectedPromptId(null)
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-primary'}`}>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              ✍️ Writing Mastery
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
              Master academic and creative writing with our world-class structured approach and interactive practice exercises.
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
                <FaRocket className="text-emerald-300" />
                <span className="text-white font-medium">Enhanced Mode</span>
              </div>
            </div>

            {isEnhancedMode && (
              <div className="mt-4 bg-emerald-500/20 backdrop-blur-sm rounded-lg p-3 max-w-2xl mx-auto">
                <p className="text-sm text-white/90">
                  Enhanced Mode: Real-time feedback, writing analytics, timer, auto-save, and comprehensive assessment!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Writing Session */}
      {selectedPromptId && selectedPrompt && isEnhancedMode && (
        <EnhancedWritingSession
          prompt={selectedPrompt}
          onBack={handleBackToPrompts}
        />
      )}

      {/* Basic Writing Mode or Prompt Selection */}
      {(!selectedPromptId || !isEnhancedMode) && (
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">
          <LevelSelector
            levels={[...new Set(writingPrompts.map(p => p.level))]}
            selectedLevel={selectedLevel}
            onChange={handleLevelChange}
            isDarkMode={isDarkMode}
          />

          {/* Writing Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaEdit className="text-black text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-black">{promptsForLevel.length}</div>
                  <div className="text-sm text-gray-600">Writing Prompts</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaPen className="text-blue-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{selectedLevel}</div>
                  <div className="text-sm text-gray-600">Current Level</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaStar className="text-yellow-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-yellow-600">6</div>
                  <div className="text-sm text-gray-600">Skill Levels</div>
                </div>
              </div>
            </div>
            <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-3">
                <FaRocket className="text-green-600 text-2xl" />
                <div>
                  <div className="text-2xl font-bold text-green-600">∞</div>
                  <div className="text-sm text-gray-600">Practice Time</div>
                </div>
              </div>
            </div>
          </div>

          {/* If no prompt selected, show list of prompts for the level */}
          {!selectedPromptId && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  Choose a Writing Prompt
                </h2>
                <div className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {promptsForLevel.length} prompts available for {selectedLevel} level
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {promptsForLevel.map(prompt => (
                  <WritingCard key={prompt.id} prompt={prompt} onSelect={handleSelectPrompt} />
                ))}
              </div>
            </div>
          )}

          {/* Basic Writing Mode */}
          {selectedPromptId && selectedPrompt && !isEnhancedMode && (
            <div className={`rounded-xl shadow-lg p-8 mb-8 mt-6 ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-4">
                <button
                  className="text-black hover:underline font-medium"
                  onClick={handleBackToPrompts}
                >
                  ← Back to prompts
                </button>
                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <FaStar className="text-yellow-500" />
                  <span className="text-sm font-medium text-black">Basic Mode</span>
                </div>
              </div>

              <div className={`mb-6 p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} border-l-4 border-black`}>
                <h3 className="font-bold text-lg text-black mb-2">{selectedPrompt.title}</h3>
                <p className="text-gray-700 mb-3">{selectedPrompt.prompt}</p>
                <div className="flex flex-wrap gap-4 text-sm text-black">
                  <span>📝 {selectedPrompt.wordCount.min}-{selectedPrompt.wordCount.max} words</span>
                  <span>⏰ {selectedPrompt.timeLimit} minutes</span>
                  <span>📚 {selectedPrompt.type}</span>
                </div>
              </div>

              <textarea
                placeholder="Start writing here..."
                className={`w-full h-64 p-4 border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-black ${isDarkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-800 border-gray-300'}`}
                style={{ lineHeight: '1.8', fontSize: '16px' }}
              />

              <div className="mt-4 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  💡 Tip: Switch to Enhanced Mode for real-time feedback and advanced features!
                </div>
                <button className="border-2 border-emerald-500 text-emerald-600 px-6 py-2 rounded-lg font-semibold hover:bg-emerald-500 hover:text-white transition-all">
                  Save Draft
                </button>
              </div>
            </div>
          )}

          {/* Writing Resources Section */}
          <div className={`mt-12 p-8 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              📚 Writing Resources & Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-black mb-2">✍️ Writing Process</h4>
                <p className="text-sm text-gray-600">Learn the step-by-step process of effective writing: planning, drafting, revising, and editing.</p>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-blue-600 mb-2">📖 Grammar Guide</h4>
                <p className="text-sm text-gray-600">Master essential grammar rules and common writing patterns for clear, effective communication.</p>
              </div>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold text-green-600 mb-2">🎯 Assessment Criteria</h4>
                <p className="text-sm text-gray-600">Understand how your writing is evaluated: content, organization, language use, and mechanics.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Writing
