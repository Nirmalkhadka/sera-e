import { useTheme } from '../contexts/ThemeContext'

function Games() {
  const { isDarkMode } = useTheme()

  return (
    <div className="min-h-screen bg-primary">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎮 Educational Games
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Learn English through fun, interactive games designed to boost your skills while having a blast!
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <div className="text-6xl mb-8">🎮</div>
          <h2 className="text-2xl font-bold text-primary mb-4">Educational Games Coming Soon</h2>
          <p className="text-secondary mb-8">
            We're creating fun and engaging games to help you learn English through interactive play.
          </p>
          <button className="btn-primary">
            Get Notified
          </button>
        </div>
      </div>
    </div>
  )
}

export default Games