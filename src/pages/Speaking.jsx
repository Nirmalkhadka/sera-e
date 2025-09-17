import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { speakingExercises, speakingLevels, speakingCategories } from '../data/speakingExercises'
import SpeakingCard from '../components/SpeakingCard'
import EnhancedSpeakingSession from '../components/EnhancedSpeakingSession'
import { FaMicrophone, FaGraduationCap, FaFilter, FaSearch, FaToggleOn, FaToggleOff, FaComments, FaVolumeUp } from 'react-icons/fa'

function Speaking() {
  const { isDarkMode } = useTheme()
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [isEnhancedMode, setIsEnhancedMode] = useState(true)

  // Get unique categories
  const categories = ['All', ...speakingCategories]

  // Filter exercises
  const filteredExercises = speakingExercises.filter(exercise => {
    const matchesLevel = selectedLevel === 'All' || exercise.level === selectedLevel
    const matchesCategory = selectedCategory === 'All' || exercise.category === selectedCategory
    const matchesSearch = exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesLevel && matchesCategory && matchesSearch
  })

  if (selectedExercise) {
    return (
      <EnhancedSpeakingSession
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
                🗣️ Speaking Practice
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Develop confident speaking skills with our interactive activities and practice exercises.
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
            <div className="text-6xl mb-8">🗣️</div>
            <h2 className="text-2xl font-bold text-primary mb-4">Basic Speaking Resources</h2>
            <p className="text-secondary mb-8">
              Switch to Enhanced Mode for interactive speaking exercises with recording capabilities.
            </p>
            <button
              onClick={() => setIsEnhancedMode(true)}
              className="btn-primary px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Try Enhanced Mode
            </button>
          </div>

          {/* Basic Features */}
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-primary mb-3">Guided Practice</h3>
              <p className="text-secondary">
                Step-by-step speaking exercises with prompts and feedback.
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">🎙️</div>
              <h3 className="text-xl font-bold text-primary mb-3">Recording Practice</h3>
              <p className="text-secondary">
                Record yourself speaking and review your pronunciation.
              </p>
            </div>

            <div className="bg-secondary rounded-xl p-6 text-center border border-primary/10">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-primary mb-3">Conversation Topics</h3>
              <p className="text-secondary">
                Practice real-world conversations and improve fluency.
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
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              🎙️ Enhanced Speaking Practice
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-6">
              Interactive speaking exercises with recording capabilities, pronunciation guides, and real-time feedback.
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
                <div className="text-2xl font-bold text-white">{speakingExercises.length}</div>
                <div className="text-white/80 text-sm">Speaking Exercises</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">{speakingLevels.length}</div>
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
      <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">
        <div className="bg-secondary rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Search speaking exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Level Filter */}
            <div className="flex items-center gap-2">
              <FaGraduationCap className="text-secondary" />
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="All">All Levels</option>
                {speakingLevels.map(level => (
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
                className="px-4 py-3 border border-primary/20 rounded-lg bg-primary/5 text-primary focus:outline-none focus:ring-2 focus:ring-green-500"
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

        {/* Exercise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExercises.map(exercise => (
            <SpeakingCard
              key={exercise.id}
              exercise={exercise}
              onSelect={setSelectedExercise}
            />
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
          <h2 className="text-2xl font-bold text-primary text-center mb-8">🌟 Enhanced Speaking Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">🎙️</div>
              <h3 className="font-bold text-primary mb-2">Voice Recording</h3>
              <p className="text-secondary text-sm">Record and playback your speaking practice</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🔤</div>
              <h3 className="font-bold text-primary mb-2">Pronunciation Guide</h3>
              <p className="text-secondary text-sm">Learn correct pronunciation with phonetic guides</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-bold text-primary mb-2">Guided Practice</h3>
              <p className="text-secondary text-sm">Step-by-step speaking exercises with prompts</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-bold text-primary mb-2">Progress Tracking</h3>
              <p className="text-secondary text-sm">Monitor your speaking improvement over time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Speaking
