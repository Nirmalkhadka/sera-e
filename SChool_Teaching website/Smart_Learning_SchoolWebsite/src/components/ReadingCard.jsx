import { useTheme } from '../contexts/ThemeContext'

function ReadingCard({ reading, onSelect }) {
  const { isDarkMode } = useTheme()
  
  return (
    <div
      className={`rounded-xl shadow-md border cursor-pointer hover:shadow-lg transition-all duration-300 group ${
        isDarkMode 
          ? 'bg-gray-800 border-gray-700 hover:border-blue-400' 
          : 'bg-white border-gray-100 hover:border-blue-200'
      }`}
      onClick={() => onSelect(reading.id)}
    >
      <div className="p-6">
        {/* Level Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            isDarkMode 
              ? 'bg-blue-900 text-blue-200' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            Level {reading.level}
          </span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold">📖</span>
          </div>
        </div>
        
        {/* Title */}
        <h4 className={`font-bold text-xl mb-3 group-hover:text-blue-600 transition-colors ${
          isDarkMode ? 'text-gray-100' : 'text-gray-800'
        }`}>
          {reading.title}
        </h4>
        
        {/* Preview Text */}
        <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {reading.text.slice(0, 120)}...
        </p>
        
        {/* Footer Info */}
        <div className={`flex items-center justify-between pt-4 border-t ${
          isDarkMode ? 'border-gray-700' : 'border-gray-100'
        }`}>
          <div className={`flex items-center gap-2 text-xs ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <span>📝 {reading.questions.length} questions</span>
          </div>
          <div className="flex items-center gap-1 text-blue-600 text-sm font-medium group-hover:text-blue-700">
            <span>Start Reading</span>
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReadingCard