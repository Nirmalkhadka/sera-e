import { useTheme } from '../contexts/ThemeContext'

function LessonPlans() {
  const { isDarkMode } = useTheme()

  return (
    <div className="min-h-screen bg-primary">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lesson Plans
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Ready-to-use lesson plans designed by experienced teachers for effective English instruction.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          <div className="text-6xl mb-8">📋</div>
          <h2 className="text-2xl font-bold text-primary mb-4">Lesson Plans Coming Soon</h2>
          <p className="text-secondary mb-8">
            We're creating detailed lesson plans with teaching notes and activity suggestions.
          </p>
          <button className="btn-primary">
            Get Notified
          </button>
        </div>
      </div>
    </div>
  )
}

export default LessonPlans
