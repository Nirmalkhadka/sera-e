import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { listeningExercises, listeningLevels } from '../data/listeningExercises'
import ListeningCard from '../components/ListeningCard'
import EnhancedListeningSession from '../components/EnhancedListeningSession'
import { FaHeadphones, FaPlay, FaGraduationCap, FaFilter, FaSearch, FaToggleOn, FaToggleOff, FaClock } from 'react-icons/fa'

function Listening() {
  const { isDarkMode } = useTheme()
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [isEnhancedMode, setIsEnhancedMode] = useState(true)

  // Get unique categories
  const categories = ['All', ...new Set(listeningExercises.map(ex => ex.category))]

  // Filter exercises
  const filteredExercises = listeningExercises.filter(exercise => {
    const matchesLevel = selectedLevel === 'All' || exercise.level === selectedLevel
    const matchesCategory = selectedCategory === 'All' || exercise.category === selectedCategory
    const matchesSearch = exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesLevel && matchesCategory && matchesSearch
  })

  if (selectedExercise) {
    return (
      <EnhancedListeningSession
        exercise={selectedExercise}
        onBack={() => setSelectedExercise(null)}
      />
    )
  }

  if (!isEnhancedMode) {
    return (
      <div className="min-h-screen bg-primary">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                👂 Listening Skills
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Enhance your listening comprehension with our audio materials and exercises.
              </p>

              {/* Mode Toggle */}
              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="text-white/80">Basic Mode</span>
                <button
                  onClick={() => setIsEnhancedMode(true)}
                  className="flex items-center text-white hover:text-yellow-300 transition-colors"
                >
                  <FaToggleOff className="text-2xl" />
                </button>
                <span className="text-white/80">Enhanced Mode</span>
              </div>
            </div>
          </div>
        </div>

        {/* Basic Content */}
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-6xl mb-8">👂</div>
            <h2 className="text-2xl font-bold text-primary mb-4">Basic Listening Resources</h2>
            <p className="text-secondary mb-8">
              Switch to Enhanced Mode for interactive listening exercises with comprehension tests.
            </p>
            <button
              onClick={() => setIsEnhancedMode(true)}
              className="btn-primary"
            >
              Try Enhanced Mode
            </button>
          </div>

          {/* Basic Features */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-xl font-bold text-primary mb-3">Audio Lessons</h3>
              <p className="text-secondary">
                Native speaker recordings with clear pronunciation and natural speed variations.
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-primary mb-3">Comprehension Tests</h3>
              <p className="text-secondary">
                Interactive quizzes to test your understanding of audio content.
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">🎙️</div>
              <h3 className="text-xl font-bold text-primary mb-3">Podcast Style</h3>
              <p className="text-secondary">
                Engaging conversations and stories to improve real-world listening skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              🎧 Enhanced Listening Sessions
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
              Interactive audio exercises with real-time comprehension tests, vocabulary building, and progress tracking.
            </p>

            {/* Mode Toggle */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-white/80">Basic Mode</span>
              <button
                onClick={() => setIsEnhancedMode(false)}
                className="flex items-center text-white hover:text-yellow-300 transition-colors"
              >
                <FaToggleOn className="text-2xl" />
              </button>
              <span className="text-white">Enhanced Mode</span>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{listeningExercises.length}</div>
                <div className="text-white/80 text-sm">Audio Exercises</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{listeningLevels.length}</div>
                <div className="text-white/80 text-sm">Difficulty Levels</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{categories.length - 1}</div>
                <div className="text-white/80 text-sm">Categories</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-secondary rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Search listening exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Level Filter */}
            <div className="flex items-center gap-2">
              <FaGraduationCap className="text-secondary" />
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Levels</option>
                {listeningLevels.map(level => (
                  <option key={level.level} value={level.level}>
                    {level.level} - {level.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <FaFilter className="text-secondary" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Exercise List */}
        <div className="space-y-4">
          {filteredExercises.map((exercise, index) => (
            <div
              key={exercise.id}
              className={`${isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'} rounded-xl p-6 border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} cursor-pointer transition-all duration-300 hover:shadow-lg group`}
              onClick={() => setSelectedExercise(exercise)}
            >
              <div className="flex items-center justify-between">
                {/* Left Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    {/* Exercise Number */}
                    <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold text-sm">
                      {index + 1}
                    </div>

                    {/* Level Badge */}
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-white text-sm font-semibold bg-gradient-to-r from-blue-500 to-blue-600">
                      <FaGraduationCap className="mr-1" />
                      {exercise.level}
                    </div>

                    {/* Category */}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                      {exercise.category}
                    </span>
                  </div>

                  {/* Title and Description */}
                  <h3 className={`text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                    {exercise.title}
                  </h3>
                  <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {exercise.description}
                  </p>

                  {/* Details Row */}
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1">
                      <FaClock className="text-blue-500" />
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{exercise.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaHeadphones className="text-green-500" />
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{exercise.questions.length} Questions</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-gray-500">📚</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{exercise.vocabulary.length} Vocabulary</span>
                    </div>
                  </div>

                  {/* Vocabulary Preview */}
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-2">
                      {exercise.vocabulary.slice(0, 4).map((vocab, vocabIndex) => (
                        <span
                          key={vocabIndex}
                          className={`px-2 py-1 rounded-full text-xs ${isDarkMode ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-700'}`}
                        >
                          {vocab.word}
                        </span>
                      ))}
                      {exercise.vocabulary.length > 4 && (
                        <span className={`px-2 py-1 rounded-full text-xs ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                          +{exercise.vocabulary.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Content - Action Button */}
                <div className="flex flex-col items-center gap-3 ml-6">
                  <div className={`text-2xl ${exercise.difficulty === 'Beginner' ? '🟢' : exercise.difficulty === 'Elementary' ? '🔵' : exercise.difficulty === 'Intermediate' ? '🟡' : exercise.difficulty === 'Upper Intermediate' ? '🟠' : exercise.difficulty === 'Advanced' ? '🔴' : '🟣'}`}>
                    {exercise.difficulty === 'Beginner' ? '🟢' :
                      exercise.difficulty === 'Elementary' ? '🔵' :
                        exercise.difficulty === 'Intermediate' ? '🟡' :
                          exercise.difficulty === 'Upper Intermediate' ? '🟠' :
                            exercise.difficulty === 'Advanced' ? '🔴' : '🟣'}
                  </div>
                  <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white rounded-lg font-semibold transition-all duration-300 transform group-hover:scale-105 shadow-lg">
                    <FaPlay className="text-sm" />
                    <span>Start Listening</span>
                  </button>
                  <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {exercise.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredExercises.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-primary mb-2">No exercises found</h3>
            <p className="text-secondary">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Features Overview */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-primary text-center mb-8">🌟 Enhanced Listening Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">🎧</div>
              <h3 className="font-bold text-primary mb-2">Interactive Audio</h3>
              <p className="text-secondary text-sm">Play, pause, adjust speed, and control volume</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">❓</div>
              <h3 className="font-bold text-primary mb-2">Comprehension Tests</h3>
              <p className="text-secondary text-sm">Multiple choice, true/false, and open-ended questions</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📝</div>
              <h3 className="font-bold text-primary mb-2">Transcripts</h3>
              <p className="text-secondary text-sm">Show/hide transcripts for better understanding</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-bold text-primary mb-2">Vocabulary</h3>
              <p className="text-secondary text-sm">Learn key words with pronunciations and definitions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Listening
