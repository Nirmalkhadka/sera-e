import { useState } from 'react'
import { FaMicrophone, FaClock, FaGraduationCap, FaVolumeUp, FaPlay, FaComments } from 'react-icons/fa'

function SpeakingCard({ exercise, onSelect }) {
  const [isHovered, setIsHovered] = useState(false)

  const getLevelColor = (level) => {
    // All levels use the same blue color
    return 'from-blue-500 to-blue-600'
  }

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      'Beginner': '🟢',
      'Elementary': '🔵', 
      'Intermediate': '🟡',
      'Upper Intermediate': '🟠',
      'Advanced': '🔴',
      'Proficiency': '🟣'
    }
    return icons[difficulty] || '⚪'
  }

  const getTypeIcon = (type) => {
    const icons = {
      'guided-practice': '🎯',
      'opinion-discussion': '💭',
      'analytical-discussion': '🔍',
      'presentation': '📊',
      'conversation': '💬'
    }
    return icons[type] || '🗣️'
  }

  return (
    <div 
      className={`bg-secondary rounded-xl p-4 border border-primary/10 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 ${
        isHovered ? 'shadow-xl' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(exercise)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className={`inline-flex items-center px-2 py-1 rounded-full text-white text-xs font-semibold bg-gradient-to-r ${getLevelColor(exercise.level)}`}>
          <FaGraduationCap className="mr-1" />
          {exercise.level}
        </div>
        <div className="text-lg">
          {getDifficultyIcon(exercise.difficulty)}
        </div>
      </div>

      {/* Title and Description */}
      <h3 className="text-lg font-bold text-primary mb-2 line-clamp-2">
        {exercise.title}
      </h3>
      <p className="text-secondary text-sm mb-3 line-clamp-2">
        {exercise.description}
      </p>

      {/* Exercise Details */}
      <div className="space-y-1 mb-3">
        <div className="flex items-center text-secondary text-xs">
          <FaClock className="mr-1 text-blue-500" />
          <span>{exercise.duration}</span>
        </div>
        <div className="flex items-center text-secondary text-xs">
          <FaComments className="mr-1 text-green-500" />
          <span>{exercise.category}</span>
        </div>
      </div>

      {/* Key Phrases Preview */}
      <div className="mb-3">
        <div className="text-xs font-semibold text-primary mb-1">Key Phrases:</div>
        <div className="flex flex-wrap gap-1">
          {exercise.keyPhrases.slice(0, 2).map((phrase, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {phrase.length > 12 ? phrase.substring(0, 12) + '...' : phrase}
            </span>
          ))}
          {exercise.keyPhrases.length > 2 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              +{exercise.keyPhrases.length - 2} more
            </span>
          )}
        </div>
      </div>

      {/* Pronunciation Focus */}
      <div className="mb-3">
        <div className="text-xs font-semibold text-primary mb-1">Pronunciation Focus:</div>
        <div className="flex flex-wrap gap-1">
          {exercise.pronunciationFocus.slice(0, 3).map((word, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
            >
              {word.word}
            </span>
          ))}
          {exercise.pronunciationFocus.length > 3 && (
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
              +{exercise.pronunciationFocus.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button className={`w-full flex items-center justify-center px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
        isHovered 
          ? 'bg-green-500 text-white transform scale-105' 
          : 'bg-primary/10 text-primary hover:bg-primary/20'
      }`}>
        <FaMicrophone className="mr-1 text-sm" />
        Start Speaking
      </button>

      {/* Difficulty Badge */}
      <div className="mt-2 text-center">
        <span className="text-xs text-secondary">
          {exercise.difficulty} Level
        </span>
      </div>
    </div>
  )
}

export default SpeakingCard
