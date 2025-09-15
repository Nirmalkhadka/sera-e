import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { 
  FaClock, FaFileAlt, FaBullseye, FaStar, FaRocket, 
  FaGraduationCap, FaEdit, FaChartLine 
} from 'react-icons/fa'

const WritingCard = ({ prompt, onSelect }) => {
  const { isDarkMode } = useTheme()

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'A1': return 'from-green-400 to-green-600'
      case 'A2': return 'from-blue-400 to-blue-600'
      case 'B1': return 'from-yellow-400 to-yellow-600'
      case 'B2': return 'from-orange-400 to-orange-600'
      case 'C1': return 'from-red-400 to-red-600'
      case 'C2': return 'from-gray-700 to-black'
      default: return 'from-gray-400 to-gray-600'
    }
  }

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return <FaStar className="text-green-500" />
      case 'Elementary': return <FaRocket className="text-blue-500" />
      case 'Intermediate': return <FaGraduationCap className="text-yellow-500" />
      case 'Upper Intermediate': return <FaChartLine className="text-orange-500" />
      case 'Advanced': return <FaEdit className="text-red-500" />
      case 'Proficiency': return <FaBullseye className="text-black" />
      default: return <FaStar className="text-gray-500" />
    }
  }

  return (
    <div 
      className={`group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${
        isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
      } rounded-xl shadow-lg border border-gray-200 overflow-hidden`}
      onClick={() => onSelect(prompt.id)}
    >
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${getDifficultyColor(prompt.level)} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getDifficultyIcon(prompt.difficulty)}
            <span className="font-bold text-lg">{prompt.level}</span>
          </div>
          <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
            {prompt.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className={`text-xl font-bold mb-3 group-hover:text-black transition-colors ${
          isDarkMode ? 'text-white' : 'text-gray-800'
        }`}>
          {prompt.title}
        </h3>
        
        <p className={`text-sm mb-4 line-clamp-3 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {prompt.prompt}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaBullseye className="text-black mx-auto mb-1" />
            <div className="text-xs text-gray-500">Words</div>
            <div className="text-sm font-semibold">{prompt.wordCount.min}-{prompt.wordCount.max}</div>
          </div>
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaClock className="text-blue-500 mx-auto mb-1" />
            <div className="text-xs text-gray-500">Time</div>
            <div className="text-sm font-semibold">{prompt.timeLimit}m</div>
          </div>
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaFileAlt className="text-green-500 mx-auto mb-1" />
            <div className="text-xs text-gray-500">Level</div>
            <div className="text-sm font-semibold">{prompt.difficulty}</div>
          </div>
        </div>

        {/* Key Vocabulary Preview */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-2">Key Vocabulary:</div>
          <div className="flex flex-wrap gap-1">
            {prompt.keyVocabulary.slice(0, 4).map((word, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                {word}
              </span>
            ))}
            {prompt.keyVocabulary.length > 4 && (
              <span className="text-xs text-gray-500">+{prompt.keyVocabulary.length - 4} more</span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full border-2 border-emerald-500 text-emerald-600 py-2 px-4 rounded-lg font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-200 transform group-hover:scale-105">
          Start Writing
        </button>
      </div>
    </div>
  )
}

export default WritingCard
