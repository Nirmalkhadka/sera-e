import { useState } from 'react'
import { FaPlay, FaHeadphones, FaClock, FaGraduationCap, FaVolumeUp } from 'react-icons/fa'

function ListeningCard({ exercise, onSelect }) {
  const [isHovered, setIsHovered] = useState(false)

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'from-green-500 to-green-600',
      'A2': 'from-blue-500 to-blue-600', 
      'B1': 'from-yellow-500 to-yellow-600',
      'B2': 'from-orange-500 to-orange-600',
      'C1': 'from-red-500 to-red-600',
      'C2': 'from-purple-500 to-purple-600'
    }
    return colors[level] || 'from-gray-500 to-gray-600'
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

  return (
    <div 
      className={`bg-secondary rounded-xl p-6 border border-primary/10 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 ${
        isHovered ? 'shadow-xl' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(exercise)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${getLevelColor(exercise.level)}`}>
          <FaGraduationCap className="mr-1" />
          {exercise.level}
        </div>
        <div className="text-2xl">
          {getDifficultyIcon(exercise.difficulty)}
        </div>
      </div>

      {/* Title and Description */}
      <h3 className="text-xl font-bold text-primary mb-2 line-clamp-2">
        {exercise.title}
      </h3>
      <p className="text-secondary text-sm mb-4 line-clamp-2">
        {exercise.description}
      </p>

      {/* Exercise Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-secondary text-sm">
          <FaClock className="mr-2 text-blue-500" />
          <span>Duration: {exercise.duration}</span>
        </div>
        <div className="flex items-center text-secondary text-sm">
          <FaVolumeUp className="mr-2 text-green-500" />
          <span>Category: {exercise.category}</span>
        </div>
        <div className="flex items-center text-secondary text-sm">
          <FaHeadphones className="mr-2 text-purple-500" />
          <span>{exercise.questions.length} Questions</span>
        </div>
      </div>

      {/* Vocabulary Preview */}
      <div className="mb-4">
        <div className="text-sm font-semibold text-primary mb-2">Key Vocabulary:</div>
        <div className="flex flex-wrap gap-1">
          {exercise.vocabulary.slice(0, 3).map((vocab, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {vocab.word}
            </span>
          ))}
          {exercise.vocabulary.length > 3 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              +{exercise.vocabulary.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
        isHovered 
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white transform scale-105' 
          : 'bg-primary/10 text-primary hover:bg-primary/20'
      }`}>
        <FaPlay className="mr-2" />
        Start Listening
      </button>

      {/* Difficulty Badge */}
      <div className="mt-3 text-center">
        <span className="text-xs text-secondary">
          {exercise.difficulty} Level
        </span>
      </div>
    </div>
  )
}

export default ListeningCard
