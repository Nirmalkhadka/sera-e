import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { 
  FaClock, FaBook, FaBullseye, FaStar, FaRocket, 
  FaGraduationCap, FaEdit, FaChartLine, FaLanguage,
  FaCheckCircle, FaPlay, FaTrophy
} from 'react-icons/fa'

const GrammarCard = ({ exercise, onSelect }) => {
  const { isDarkMode } = useTheme()

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'A1': return 'from-green-400 to-green-600'
      case 'A2': return 'from-blue-400 to-blue-600'
      case 'B1': return 'from-yellow-400 to-yellow-600'
      case 'B2': return 'from-orange-400 to-orange-600'
      case 'C1': return 'from-red-400 to-red-600'
      case 'C2': return 'from-purple-400 to-purple-600'
      default: return 'from-gray-400 to-gray-600'
    }
  }

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return <FaStar className="text-green-500" />
      case 'Elementary': return <FaRocket className="text-blue-500" />
      case 'Intermediate': return <FaGraduationCap className="text-yellow-500" />
      case 'Upper-Intermediate': return <FaChartLine className="text-orange-500" />
      case 'Advanced': return <FaEdit className="text-red-500" />
      case 'Proficiency': return <FaBullseye className="text-purple-500" />
      default: return <FaStar className="text-gray-500" />
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'multiple-choice': return <FaCheckCircle className="text-blue-500" />
      case 'fill-in-the-blank': return <FaEdit className="text-green-500" />
      case 'drag-and-drop': return <FaPlay className="text-purple-500" />
      case 'transformation': return <FaLanguage className="text-orange-500" />
      case 'completion': return <FaBook className="text-red-500" />
      case 'error-correction': return <FaTrophy className="text-yellow-500" />
      default: return <FaBook className="text-gray-500" />
    }
  }

  return (
    <div 
      className={`group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${
        isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'
      } rounded-xl shadow-lg border border-gray-200 overflow-hidden`}
      onClick={() => onSelect(exercise.id)}
    >
      {/* Header with gradient */}
      <div className={`bg-gradient-to-r ${getDifficultyColor(exercise.level)} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getDifficultyIcon(exercise.difficulty)}
            <span className="font-bold text-lg">{exercise.level}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
            {getTypeIcon(exercise.type)}
            <span className="text-xs font-medium capitalize">
              {exercise.type.replace('-', ' ')}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className={`text-xl font-bold group-hover:text-green-600 transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {exercise.title}
          </h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
          }`}>
            {exercise.category}
          </span>
        </div>
        
        <p className={`text-sm mb-4 line-clamp-2 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {exercise.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaBook className="text-green-500 mx-auto mb-1" />
            <div className="text-xs text-gray-500">Questions</div>
            <div className="text-sm font-semibold">{exercise.exercises.length}</div>
          </div>
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaClock className="text-blue-500 mx-auto mb-1" />
            <div className="text-xs text-gray-500">Time</div>
            <div className="text-sm font-semibold">{exercise.timeLimit}m</div>
          </div>
          <div className={`text-center p-2 rounded-lg ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <FaBullseye className="text-purple-500 mx-auto mb-1" />
            <div className="text-xs text-gray-500">Level</div>
            <div className="text-sm font-semibold">{exercise.difficulty}</div>
          </div>
        </div>

        {/* Grammar Rules Preview */}
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-2">Key Grammar Rules:</div>
          <div className="space-y-1">
            {exercise.grammar_rules.slice(0, 2).map((rule, index) => (
              <div key={index} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-500 text-xs mt-0.5 flex-shrink-0" />
                <span className="text-xs text-gray-600 line-clamp-1">{rule}</span>
              </div>
            ))}
            {exercise.grammar_rules.length > 2 && (
              <span className="text-xs text-gray-500">+{exercise.grammar_rules.length - 2} more rules</span>
            )}
          </div>
        </div>

        {/* Explanation Preview */}
        <div className={`mb-4 p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-blue-50'} border-l-4 border-blue-500`}>
          <div className="flex items-center gap-2 mb-1">
            <FaLanguage className="text-blue-600 text-sm" />
            <span className="text-xs font-semibold text-blue-800">Quick Explanation</span>
          </div>
          <p className="text-xs text-blue-700 line-clamp-2">{exercise.explanation}</p>
        </div>

        {/* Action Button */}
        <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-200 transform group-hover:scale-105 flex items-center justify-center gap-2">
          <FaPlay className="text-sm" />
          Start Practice
        </button>
      </div>
    </div>
  )
}

export default GrammarCard
