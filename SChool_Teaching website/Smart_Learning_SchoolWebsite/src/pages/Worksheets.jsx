import { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'

function Worksheets() {
  const { isDarkMode } = useTheme()
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const worksheetData = [
    {
      title: "Academic Writing Structure",
      level: "B2",
      subject: "Writing",
      type: "Practice Sheet",
      description: "Learn to structure academic essays with introduction, body, and conclusion paragraphs",
      downloads: 3420,
      rating: 4.8,
      pages: 6,
      exercises: 12,
      date: "2025-01-20",
      preview: "https://example.com/preview1",
      topics: ["Essay Writing", "Academic Style", "Paragraph Structure"]
    },
    {
      title: "Present Perfect Tense Mastery",
      level: "B1",
      subject: "Grammar",
      type: "Exercise Pack",
      description: "Comprehensive practice with present perfect tense usage and time expressions",
      downloads: 2890,
      rating: 4.9,
      pages: 8,
      exercises: 25,
      date: "2025-01-18",
      preview: "https://example.com/preview2",
      topics: ["Tenses", "Time Expressions", "Speaking Practice"]
    },
    {
      title: "Business English Vocabulary",
      level: "B2",
      subject: "Vocabulary",
      type: "Word Bank",
      description: "Essential business terms, phrases, and expressions for professional communication",
      downloads: 2156,
      rating: 4.7,
      pages: 10,
      exercises: 18,
      date: "2025-01-15",
      preview: "https://example.com/preview3",
      topics: ["Business Terms", "Professional Communication", "Email Writing"]
    },
    {
      title: "Reading Comprehension Pack",
      level: "B1",
      subject: "Reading",
      type: "Text Analysis",
      description: "Multiple short texts with comprehension questions and vocabulary exercises",
      downloads: 1987,
      rating: 4.6,
      pages: 12,
      exercises: 20,
      date: "2025-01-12",
      preview: "https://example.com/preview4",
      topics: ["Reading Skills", "Comprehension", "Vocabulary in Context"]
    },
    {
      title: "Conversation Starters & Questions",
      level: "A2",
      subject: "Speaking",
      type: "Discussion Guide",
      description: "Fun conversation topics and questions for speaking practice in pairs or groups",
      downloads: 3211,
      rating: 4.8,
      pages: 4,
      exercises: 30,
      date: "2025-01-10",
      preview: "https://example.com/preview5",
      topics: ["Speaking Practice", "Conversation Skills", "Discussion Topics"]
    },
    {
      title: "Listening Skills Development",
      level: "B1",
      subject: "Listening",
      type: "Audio + Worksheet",
      description: "Audio materials with listening exercises and transcript analysis",
      downloads: 1654,
      rating: 4.5,
      pages: 7,
      exercises: 15,
      date: "2025-01-08",
      preview: "https://example.com/preview6",
      topics: ["Listening Comprehension", "Audio Analysis", "Note Taking"]
    },
    {
      title: "Advanced Grammar Challenges",
      level: "C1",
      subject: "Grammar",
      type: "Challenge Set",
      description: "Complex grammar structures and advanced usage patterns for proficient learners",
      downloads: 892,
      rating: 4.9,
      pages: 14,
      exercises: 35,
      date: "2025-01-05",
      preview: "https://example.com/preview7",
      topics: ["Advanced Grammar", "Complex Structures", "Formal Writing"]
    },
    {
      title: "Creative Writing Prompts",
      level: "B2",
      subject: "Writing",
      type: "Creative Pack",
      description: "Inspiring writing prompts and creative exercises to improve writing fluency",
      downloads: 1423,
      rating: 4.7,
      pages: 8,
      exercises: 20,
      date: "2025-01-03",
      preview: "https://example.com/preview8",
      topics: ["Creative Writing", "Writing Fluency", "Imagination"]
    }
  ]

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const subjects = ['all', 'Grammar', 'Vocabulary', 'Reading', 'Writing', 'Speaking', 'Listening']
  const types = ['all', 'Practice Sheet', 'Exercise Pack', 'Word Bank', 'Text Analysis', 'Discussion Guide', 'Audio + Worksheet', 'Challenge Set', 'Creative Pack']

  const filteredWorksheets = worksheetData.filter(worksheet => {
    const levelMatch = selectedLevel === 'all' || worksheet.level === selectedLevel
    const subjectMatch = selectedSubject === 'all' || worksheet.subject === selectedSubject
    const typeMatch = selectedType === 'all' || worksheet.type === selectedType
    const searchMatch = searchTerm === '' || 
      worksheet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worksheet.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worksheet.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return levelMatch && subjectMatch && typeMatch && searchMatch
  })

  const sortedWorksheets = [...filteredWorksheets].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date)
      case 'oldest':
        return new Date(a.date) - new Date(b.date)
      case 'popular':
        return b.downloads - a.downloads
      case 'rating':
        return b.rating - a.rating
      case 'title':
        return a.title.localeCompare(b.title)
      default:
        return 0
    }
  })

  const handleDownload = (worksheet) => {
    alert(`Downloading "${worksheet.title}"...\n\nDetails:\n- ${worksheet.pages} pages\n- ${worksheet.exercises} exercises\n- ${worksheet.rating}/5 stars\n- Downloaded ${worksheet.downloads} times`)
  }

  const handlePreview = (worksheet) => {
    alert(`Preview of "${worksheet.title}":\n\n${worksheet.description}\n\nTopics covered:\n${worksheet.topics.map(topic => `• ${topic}`).join('\n')}\n\nLevel: ${worksheet.level}\nType: ${worksheet.type}`)
  }

  const totalExercises = sortedWorksheets.reduce((sum, worksheet) => sum + worksheet.exercises, 0)
  const totalPages = sortedWorksheets.reduce((sum, worksheet) => sum + worksheet.pages, 0)

  return (
    <div className="min-h-screen bg-primary">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Worksheets Library
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Download our comprehensive collection of printable worksheets for all English skill levels. 
              Perfect for classroom use or self-study.
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-secondary rounded-lg shadow-sm border border-primary/20 p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Search Worksheets</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title, topic..."
                className="w-full p-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-secondary text-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Level</label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full p-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-secondary text-primary"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all' ? 'All Levels' : level}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full p-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-secondary text-primary"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject}>
                    {subject === 'all' ? 'All Subjects' : subject}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-secondary text-primary"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-secondary text-primary"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Downloaded</option>
                <option value="rating">Highest Rated</option>
                <option value="title">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <div className="text-secondary">
            Showing <span className="font-semibold">{sortedWorksheets.length}</span> worksheets
            {searchTerm && ` for "${searchTerm}"`}
          </div>
          
          <div className="flex items-center gap-6 text-sm text-secondary">
            <span><strong>{totalPages}</strong> total pages</span>
            <span><strong>{totalExercises}</strong> total exercises</span>
            <button 
              onClick={() => {
                setSearchTerm('')
                setSelectedLevel('all')
                setSelectedSubject('all')
                setSelectedType('all')
              }}
              className="text-green-600 hover:text-blue-600 font-semibold transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Worksheets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedWorksheets.map((worksheet, index) => (
            <div key={index} className="bg-secondary rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-primary/10">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                    {worksheet.level}
                  </span>
                  <div className="flex items-center text-yellow-500">
                    <span className="text-sm font-semibold mr-1 text-primary">{worksheet.rating}</span>
                    <span>⭐</span>
                  </div>
                </div>

                {/* Title and Subject */}
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-primary mb-1">{worksheet.title}</h3>
                  <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-semibold">
                    {worksheet.subject}
                  </span>
                </div>

                {/* Description */}
                <p className="text-secondary text-sm mb-4 line-clamp-3">{worksheet.description}</p>

                {/* Topics */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {worksheet.topics.slice(0, 2).map((topic, i) => (
                      <span key={i} className="text-xs bg-primary/10 text-secondary px-2 py-1 rounded">
                        {topic}
                      </span>
                    ))}
                    {worksheet.topics.length > 2 && (
                      <span className="text-xs text-secondary">+{worksheet.topics.length - 2} more</span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 text-center text-sm text-secondary mb-4">
                  <div>
                    <div className="font-semibold text-primary">{worksheet.pages}</div>
                    <div className="text-xs">Pages</div>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">{worksheet.exercises}</div>
                    <div className="text-xs">Exercises</div>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">{worksheet.downloads}</div>
                    <div className="text-xs">Downloads</div>
                  </div>
                </div>

                {/* Type and Date */}
                <div className="flex items-center justify-between text-xs text-secondary mb-4">
                  <span>{worksheet.type}</span>
                  <span>{new Date(worksheet.date).toLocaleDateString()}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => handlePreview(worksheet)}
                    className="btn-secondary text-sm"
                  >
                    Preview
                  </button>
                  <button 
                    onClick={() => handleDownload(worksheet)}
                    className="btn-primary text-sm flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedWorksheets.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-bold text-primary mb-2">No worksheets found</h3>
            <p className="text-secondary mb-4">Try adjusting your search criteria or browse all worksheets</p>
            <button 
              onClick={() => {
                setSearchTerm('')
                setSelectedLevel('all')
                setSelectedSubject('all')
                setSelectedType('all')
              }}
              className="btn-primary"
            >
              Show All Worksheets
            </button>
          </div>
        )}

        {/* Teaching Tips */}
        <div className="mt-16 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8 border border-primary/10">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">
            How to Use Our Worksheets Effectively
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">📋</div>
              <h4 className="font-semibold mb-2 text-primary">Preview First</h4>
              <p className="text-sm text-secondary">Always preview worksheets to ensure they match your learning objectives</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-3">👥</div>
              <h4 className="font-semibold mb-2 text-primary">Group Activities</h4>
              <p className="text-sm text-secondary">Many worksheets work great for pair or group work in classrooms</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-3">✏️</div>
              <h4 className="font-semibold mb-2 text-primary">Progressive Practice</h4>
              <p className="text-sm text-secondary">Start with easier exercises and gradually move to more challenging ones</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-3">📝</div>
              <h4 className="font-semibold mb-2 text-primary">Track Progress</h4>
              <p className="text-sm text-secondary">Keep records of completed worksheets to monitor learning progress</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Worksheets
