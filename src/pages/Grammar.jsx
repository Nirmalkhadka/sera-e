import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import grammarExercises from '../data/grammarExercises'
import LevelSelector from '../components/LevelSelector'
import GrammarCard from '../components/GrammarCard'
import EnhancedGrammarSession from '../components/EnhancedGrammarSession'
import { FaStar, FaRocket, FaGraduationCap, FaBook, FaTrophy, FaChartLine } from 'react-icons/fa'

import { FaBookmark, FaRegBookmark, FaMedal, FaCrown } from 'react-icons/fa'

function Grammar() {
  const { isDarkMode } = useTheme()

  // State for filtering and search
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedExerciseId, setSelectedExerciseId] = useState(null)
  const [isEnhancedMode, setIsEnhancedMode] = useState(true)
  const [bookmarked, setBookmarked] = useState([])
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [showTopicModal, setShowTopicModal] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [dailyChallenge, setDailyChallenge] = useState(null)
  const [practicedCount, setPracticedCount] = useState(0)
  const [progressPercent, setProgressPercent] = useState(0)
  const [animateHero, setAnimateHero] = useState(false)

  // Comprehensive Grammar Topics organized by categories
  const grammarTopics = [
    { title: "Present Perfect - Just, Yet & Already", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Time adverbs with present perfect for recent actions", worksheets: 16, exercises: 48, examples: "I have just arrived. Have you finished yet?", keyPoints: ["Just (recent)", "Already (sooner)", "Yet (questions/negatives)"] },
    { title: "Present Perfect - For and Since", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Duration and starting point expressions", worksheets: 14, exercises: 42, examples: "I have lived here for 5 years / since 2019", keyPoints: ["For (duration)", "Since (starting point)", "Time periods"] },
    { title: "Present Perfect - Ever and Never", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Questions about life experiences and strong negatives", worksheets: 12, exercises: 36, examples: "Have you ever been to Japan? I have never seen that.", keyPoints: ["Ever (questions)", "Never (negative)", "Life experiences"] },
    { title: "Present Perfect Wh Questions", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Question formation with present perfect tense", worksheets: 10, exercises: 30, examples: "What have you done? Where has she gone?", keyPoints: ["Question formation", "Auxiliary placement", "Past participles"] },
    { title: "Present Perfect Yes/No Questions", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Yes/No questions and short answers with present perfect", worksheets: 8, exercises: 24, examples: "Have you finished? Yes, I have.", keyPoints: ["Have/Has questions", "Short answers", "Tag questions"] },
    { title: "Present Perfect Continuous", category: "Present Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Ongoing actions that started in the past and continue", worksheets: 16, exercises: 48, examples: "I have been working here for 3 years.", keyPoints: ["Have/Has been + ing", "Duration", "Temporary actions"] },
    { title: "Present Simple vs. Present Perfect", category: "Present Tenses", level: "B1", difficulty: "Intermediate", description: "Contrasting simple facts with completed actions", worksheets: 18, exercises: 54, examples: "I work here (job) vs I have worked here (experience)", keyPoints: ["Time reference", "Relevance to now", "Completed vs ongoing"] },
    { title: "Past Simple Affirmative & Negative", category: "Past Tenses", level: "A2", difficulty: "Elementary", description: "Regular and irregular past forms, negative constructions", worksheets: 20, exercises: 60, examples: "I worked / I didn't work. She went / She didn't go.", keyPoints: ["Regular -ed endings", "Irregular verbs", "Didn't + base form"] },
    { title: "Past Simple Regular Verbs", category: "Past Tenses", level: "A2", difficulty: "Elementary", description: "Formation rules and pronunciation of -ed endings", worksheets: 15, exercises: 45, examples: "walk → walked, study → studied, stop → stopped", keyPoints: ["Spelling rules", "Pronunciation", "Regular patterns"] },
    { title: "Past Simple Was and Were", category: "Past Tenses", level: "A2", difficulty: "Elementary", description: "Past forms of 'be' in statements and questions", worksheets: 12, exercises: 36, examples: "I was happy. Were you there? They weren't ready.", keyPoints: ["Was/Were forms", "Questions", "Negatives"] },
    { title: "Past Simple Wh Questions", category: "Past Tenses", level: "A2", difficulty: "Elementary", description: "Question formation with question words in past tense", worksheets: 14, exercises: 42, examples: "What did you do? Where did she go?", keyPoints: ["Did + base form", "Question word order", "Irregular verbs"] },
    { title: "Past Simple Yes/No Questions", category: "Past Tenses", level: "A2", difficulty: "Elementary", description: "Yes/No questions and short answers in past tense", worksheets: 10, exercises: 30, examples: "Did you go? Yes, I did. / No, I didn't.", keyPoints: ["Did questions", "Short answers", "Pronunciation"] },
    { title: "Past Continuous", category: "Past Tenses", level: "B1", difficulty: "Intermediate", description: "Past ongoing actions and interrupted actions", worksheets: 16, exercises: 48, examples: "I was working when she called.", keyPoints: ["Was/Were + ing", "Interrupted actions", "Background events"] },
    { title: "Past Simple vs. Past Continuous", category: "Past Tenses", level: "B1", difficulty: "Intermediate", description: "Completed vs ongoing past actions, narrative structure", worksheets: 18, exercises: 54, examples: "I read (finished) vs I was reading (ongoing)", keyPoints: ["Completed vs ongoing", "When/while", "Storytelling"] },
    { title: "Past Perfect Simple", category: "Past Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Actions completed before another past action", worksheets: 14, exercises: 42, examples: "I had finished before she arrived.", keyPoints: ["Had + past participle", "Time sequence", "Already/just/never"] },
    { title: "Past Perfect Continuous", category: "Past Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Ongoing actions before another past point", worksheets: 12, exercises: 36, examples: "I had been working there for 2 years when I quit.", keyPoints: ["Had been + ing", "Duration before past", "Cause and effect"] },
    { title: "Past Perfect Simple & Continuous", category: "Past Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Comparing simple and continuous past perfect forms", worksheets: 16, exercises: 48, examples: "I had read (completed) vs I had been reading (ongoing)", keyPoints: ["Completed vs ongoing", "Time expressions", "Context"] },
    { title: "Past Simple vs. Present Perfect", category: "Past Tenses", level: "B1", difficulty: "Intermediate", description: "Distinguishing past time vs present relevance", worksheets: 20, exercises: 60, examples: "I went yesterday (past) vs I have been there (experience)", keyPoints: ["Time expressions", "Finished vs unfinished", "Relevance"] },
    { title: "Be Going To Statements", category: "Future Tenses", level: "A2", difficulty: "Elementary", description: "Future plans and predictions based on evidence", worksheets: 14, exercises: 42, examples: "I am going to study. It's going to rain.", keyPoints: ["Am/Is/Are going to", "Plans", "Predictions"] },
    { title: "Be Going To Wh Questions", category: "Future Tenses", level: "A2", difficulty: "Elementary", description: "Question formation with going to future", worksheets: 12, exercises: 36, examples: "What are you going to do? Where is she going to go?", keyPoints: ["Question formation", "Be + going to", "Future plans"] },
    { title: "Be Going To Yes/No Questions", category: "Future Tenses", level: "A2", difficulty: "Elementary", description: "Yes/No questions and answers with going to", worksheets: 10, exercises: 30, examples: "Are you going to come? Yes, I am.", keyPoints: ["Yes/No questions", "Short answers", "Future intentions"] },
    { title: "Be Going To & Present Continuous", category: "Future Tenses", level: "B1", difficulty: "Intermediate", description: "Different ways to express future plans and arrangements", worksheets: 16, exercises: 48, examples: "I'm going to buy vs I'm buying (arranged)", keyPoints: ["Plans vs arrangements", "Time expressions", "Certainty levels"] },
    { title: "Future Simple", category: "Future Tenses", level: "B1", difficulty: "Intermediate", description: "Will for predictions, decisions, and promises", worksheets: 18, exercises: 54, examples: "I will help you. It will be sunny tomorrow.", keyPoints: ["Will + base form", "Spontaneous decisions", "Predictions"] },
    { title: "Future Continuous", category: "Future Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Ongoing actions at future time points", worksheets: 14, exercises: 42, examples: "I will be working at 9am tomorrow.", keyPoints: ["Will be + ing", "Future time points", "Politeness"] },
    { title: "Future Perfect Simple", category: "Future Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Completed actions before future time", worksheets: 12, exercises: 36, examples: "I will have finished by 5pm.", keyPoints: ["Will have + past participle", "Deadlines", "Completion"] },
    { title: "Future Perfect Continuous", category: "Future Tenses", level: "C1", difficulty: "Advanced", description: "Duration of ongoing actions up to future point", worksheets: 10, exercises: 30, examples: "I will have been working here for 10 years next month.", keyPoints: ["Will have been + ing", "Duration", "Future milestones"] },
    { title: "Future Continuous vs. Future Perfect", category: "Future Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Ongoing vs completed future actions", worksheets: 14, exercises: 42, examples: "I will be reading (ongoing) vs I will have read (completed)", keyPoints: ["Ongoing vs completed", "Time expressions", "Context"] },
    { title: "Future Time Clauses", category: "Future Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "When, before, after, as soon as with future meaning", worksheets: 16, exercises: 48, examples: "When I arrive, I will call you.", keyPoints: ["Time conjunctions", "Present in time clauses", "Sequence"] },
    { title: "Zero Conditional", category: "Conditionals", level: "A2", difficulty: "Elementary", description: "General truths and scientific facts", worksheets: 12, exercises: 36, examples: "If you heat water, it boils.", keyPoints: ["If + present, present", "General truths", "Scientific facts"] },
    { title: "First Conditional", category: "Conditionals", level: "B1", difficulty: "Intermediate", description: "Real future possibilities and likely outcomes", worksheets: 16, exercises: 48, examples: "If it rains, we will stay inside.", keyPoints: ["If + present, will", "Real possibilities", "Future results"] },
    { title: "Second Conditional", category: "Conditionals", level: "B1", difficulty: "Intermediate", description: "Hypothetical present situations and unlikely events", worksheets: 18, exercises: 54, examples: "If I were rich, I would travel the world.", keyPoints: ["If + past, would", "Hypothetical", "Unlikely situations"] },
    { title: "Third Conditional", category: "Conditionals", level: "B2", difficulty: "Upper-Intermediate", description: "Regrets and imaginary past situations", worksheets: 14, exercises: 42, examples: "If I had studied, I would have passed.", keyPoints: ["If + past perfect, would have", "Regrets", "Imaginary past"] },
    { title: "Mixed Conditionals", category: "Conditionals", level: "C1", difficulty: "Advanced", description: "Combining different conditional types for complex meaning", worksheets: 12, exercises: 36, examples: "If I had studied medicine, I would be a doctor now.", keyPoints: ["Past condition, present result", "Complex relationships", "Time mixing"] },
    { title: "Passive Voice", category: "Voice", level: "B1", difficulty: "Intermediate", description: "Formation and use of passive constructions", worksheets: 20, exercises: 60, examples: "The book was written by Shakespeare.", keyPoints: ["Be + past participle", "By + agent", "Focus change"] },
    { title: "Active vs. Passive Voice", category: "Voice", level: "B2", difficulty: "Upper-Intermediate", description: "Choosing between active and passive for effect", worksheets: 16, exercises: 48, examples: "I wrote the letter (active) vs The letter was written (passive)", keyPoints: ["Focus differences", "Formal writing", "Agent importance"] },
    { title: "Past Simple Passive", category: "Voice", level: "B1", difficulty: "Intermediate", description: "Past passive constructions and usage", worksheets: 14, exercises: 42, examples: "The house was built in 1985.", keyPoints: ["Was/Were + past participle", "Past events", "Unknown agents"] },
    { title: "Present Simple Passive", category: "Voice", level: "B1", difficulty: "Intermediate", description: "Present passive for general facts and processes", worksheets: 12, exercises: 36, examples: "English is spoken worldwide.", keyPoints: ["Am/Is/Are + past participle", "General facts", "Processes"] },
    { title: "Comparatives", category: "Comparisons", level: "A2", difficulty: "Elementary", description: "Comparing two things using -er and more", worksheets: 16, exercises: 48, examples: "She is taller than me. This is more expensive.", keyPoints: ["-er endings", "More + adjective", "Than usage"] },
    { title: "Superlatives", category: "Comparisons", level: "A2", difficulty: "Elementary", description: "Expressing the highest degree with -est and most", worksheets: 14, exercises: 42, examples: "She is the tallest. This is the most expensive.", keyPoints: ["-est endings", "Most + adjective", "The + superlative"] },
    { title: "Comparatives & Superlatives", category: "Comparisons", level: "B1", difficulty: "Intermediate", description: "Advanced comparison structures and irregular forms", worksheets: 18, exercises: 54, examples: "Good → better → best, much better, by far the best", keyPoints: ["Irregular forms", "Intensifiers", "Complex comparisons"] },
    { title: "Noun Clauses", category: "Clauses & Phrases", level: "B2", difficulty: "Upper-Intermediate", description: "That-clauses, wh-clauses, and if-clauses as nouns", worksheets: 16, exercises: 48, examples: "I think that he is right. What you said is true.", keyPoints: ["That-clauses", "Wh-clauses", "Subject/object function"] },
    { title: "Noun Phrases", category: "Clauses & Phrases", level: "B2", difficulty: "Upper-Intermediate", description: "Complex noun phrase structures and modification", worksheets: 14, exercises: 42, examples: "The book that I bought yesterday is interesting.", keyPoints: ["Pre-modification", "Post-modification", "Relative clauses"] },
    { title: "Adverbial Clauses", category: "Clauses & Phrases", level: "B2", difficulty: "Upper-Intermediate", description: "Time, reason, condition, and purpose clauses", worksheets: 18, exercises: 54, examples: "When I arrived, because it was late, so that I could see", keyPoints: ["Time clauses", "Reason clauses", "Purpose clauses"] },
    { title: "Adverbial Phrases", category: "Clauses & Phrases", level: "B2", difficulty: "Upper-Intermediate", description: "Prepositional and participial adverbial phrases", worksheets: 12, exercises: 36, examples: "In the morning, having finished, to see better", keyPoints: ["Prepositional phrases", "Participial phrases", "Position"] },
    { title: "Clauses of Manner", category: "Clauses & Phrases", level: "B2", difficulty: "Upper-Intermediate", description: "How actions are performed using as, like, as if", worksheets: 10, exercises: 30, examples: "She speaks as if she knows everything.", keyPoints: ["As/like distinction", "As if/as though", "Manner expression"] },
    { title: "Gerunds & Infinitives", category: "Gerunds & Infinitives", level: "B1", difficulty: "Intermediate", description: "Verb patterns with -ing forms and to-infinitives", worksheets: 20, exercises: 60, examples: "I enjoy reading. I want to go.", keyPoints: ["Verb + gerund", "Verb + infinitive", "Meaning changes"] },
    { title: "Narrative Tenses", category: "Narrative Tenses", level: "B2", difficulty: "Upper-Intermediate", description: "Using past tenses for storytelling and sequencing", worksheets: 16, exercises: 48, examples: "I was walking when I saw... I had never seen...", keyPoints: ["Past simple", "Past continuous", "Past perfect", "Sequencing"] },
    { title: "Irregular Verbs", category: "Irregular Verbs", level: "A2", difficulty: "Elementary", description: "Common irregular verb forms and patterns", worksheets: 25, exercises: 75, examples: "go → went → gone, see → saw → seen", keyPoints: ["Common patterns", "Pronunciation", "Usage contexts"] },
    { title: "Have Got & Has Got", category: "Modals & Related", level: "A2", difficulty: "Elementary", description: "Possession and characteristics using have got", worksheets: 12, exercises: 36, examples: "I have got a car. She has got blue eyes.", keyPoints: ["Possession", "Characteristics", "Questions/negatives"] },
    { title: "I wish & If only", category: "Modals & Related", level: "B2", difficulty: "Upper-Intermediate", description: "Expressing regrets and wishes about past and present", worksheets: 14, exercises: 42, examples: "I wish I were taller. If only I had studied harder.", keyPoints: ["Present wishes", "Past regrets", "Unreal situations"] },
    { title: "Imperatives", category: "Imperatives", level: "A1", difficulty: "Beginner", description: "Commands, instructions, and requests", worksheets: 10, exercises: 30, examples: "Open the door. Please sit down. Don't touch that.", keyPoints: ["Positive commands", "Negative commands", "Politeness"] },
    { title: "Punctuation", category: "Punctuation", level: "B1", difficulty: "Intermediate", description: "Correct punctuation in academic and formal writing", worksheets: 16, exercises: 48, examples: "Commas, semicolons; colons: and quotation marks.", keyPoints: ["Comma rules", "Semicolons", "Quotation marks", "Academic style"] }
  ];

  // Filter topics based on selections
  const filteredTopics = grammarTopics.filter(topic => {
    const matchesLevel = selectedLevel === 'all' || topic.level === selectedLevel
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesLevel && matchesCategory && matchesSearch
  })

  // Get unique categories and levels
  const categories = ['all', ...new Set(grammarTopics.map(topic => topic.category))]
  const levels = [...new Set(grammarTopics.map(topic => topic.level))]

  // Get selected exercise from grammarExercises data
  const selectedExercise = grammarExercises.find(ex => ex.id === selectedExerciseId)

  // If an exercise is selected, show the enhanced session
  if (selectedExercise && isEnhancedMode) {
    return (
      <EnhancedGrammarSession
        exercise={selectedExercise}
        onBack={() => setSelectedExerciseId(null)}
      />
    )
  }

  // Helper function to find matching exercise for a topic
  const findExerciseForTopic = (topic) => {
    const matchingExercise = grammarExercises.find(ex =>
      ex.title.toLowerCase().includes(topic.title.toLowerCase().split(' ')[0]) ||
      ex.category === topic.category
    )
    return matchingExercise?.id || grammarExercises[0]?.id // Fallback to first exercise
  }

  // Bookmark handlers
  const isBookmarked = (title) => bookmarked.includes(title)
  const toggleBookmark = (title) => {
    setBookmarked((prev) =>
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    )
  }

  // Handlers for topic modal
  const handleOpenTopicModal = (topic) => {
    setSelectedTopic(topic)
    setShowTopicModal(true)
  }
  const handleCloseTopicModal = () => {
    setSelectedTopic(null)
    setShowTopicModal(false)
  }


  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>

      {/* Hero Section */}
      <div className={`relative bg-gradient-to-r from-green-600 to-blue-600 overflow-hidden ${animateHero ? 'animate-fadeIn' : ''}`} style={{ minHeight: 340 }}>
        <div className="absolute -top-10 -left-10 w-60 h-60 bg-green-400/20 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-blue-400/20 rounded-full blur-2xl"></div>
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-14 md:py-20 relative z-10">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <span className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-lg font-semibold text-white shadow-md">
                <FaBook className="text-yellow-300 animate-bounce" />
                Grammar Mastery Center

              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
              Unlock Your English Grammar Superpower!
            </h1>
            <p className="text-xl max-w-2xl mx-auto mb-8 text-white/90">
              All essential grammar topics, interactive practice, and expert tips. <span className="font-bold text-yellow-200">From Beginner to Advanced</span> — master grammar with fun, structure, and confidence.
            </p>
            {/* <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/20 min-w-[120px]">
                <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  <FaBook className="text-yellow-200" />
                  {grammarTopics.reduce((sum, topic) => sum + topic.worksheets, 0)}
                </div>
                <div className="text-sm text-white/80">Worksheets</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/20 min-w-[120px]">
                <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  <FaTrophy className="text-yellow-300" />
                  {grammarTopics.reduce((sum, topic) => sum + topic.exercises, 0)}
                </div>
                <div className="text-sm text-white/80">Exercises</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/20 min-w-[120px]">
                <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  <FaGraduationCap className="text-blue-200" />
                  {levels.length}
                </div>
                <div className="text-sm text-white/80">Levels</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/20 min-w-[120px]">
                <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                  <FaStar className="text-pink-200" />
                  100+
                </div>
                <div className="text-sm text-white/80">Tips & Examples</div>
              </div>
            </div> */}
            <div className="mt-10">
              <Link
                to="/signup"
                className="inline-flex items-center bg-white text-green-600 hover:bg-gray-100 px-6 py-2 rounded-lg font-bold text-base shadow-lg transition-colors btn-hover-scale"
              >
                Start Free Practice
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Challenge & Progress Tracker */}
      <div className="max-w-8xl mx-auto px-4 lg:px-32 pt-8 pb-2 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Daily Challenge Card */}
        <div className={`flex-1 bg-gradient-to-r from-yellow-200 to-green-200 rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-4 animate-fadeIn`}>
          <div className="flex-shrink-0 text-4xl text-green-600"><FaMedal /></div>
          <div className="flex-1">
            <div className="text-lg font-bold text-green-800 mb-1">Daily Challenge</div>
            <div className="text-green-700 text-base mb-2">{dailyChallenge?.title}</div>
            <div className="text-sm text-green-600 mb-2">{dailyChallenge?.description}</div>
            <button
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow transition-colors"
              onClick={() => setSelectedExerciseId(findExerciseForTopic(dailyChallenge))}
              disabled={!dailyChallenge}
            >
              Practice Challenge <FaRocket className="ml-1" />
            </button>
          </div>
        </div>
        {/* Progress Tracker */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-2">
            <FaChartLine className="text-green-500 text-2xl" />
            <span className="font-bold text-green-700">Progress</span>
          </div>
          <div className="w-full bg-green-100 rounded-full h-4 mb-2">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-400 h-4 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="text-sm text-green-700">{practicedCount} / {grammarTopics.length} topics practiced ({progressPercent}%)</div>
          {progressPercent === 100 && (
            <div className="mt-2 flex items-center gap-1 text-yellow-600 font-bold"><FaCrown /> Grammar Master!</div>
          )}
        </div>
      </div>


      <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">


        {/* Filters Section */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6 mb-8 border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                Search Topics
              </label>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`block w-full p-2 pl-10 text-sm text-gray-700 ${isDarkMode ? 'bg-gray-700 border-gray-600 placeholder-gray-400' : 'bg-gray-100 border-gray-300 placeholder-gray-500'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600`}
                placeholder="Search grammar topics..."
              />
            </div>
            {/* Level */}
            <div>
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className={`block w-full p-2 text-sm text-gray-700 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600`}
              >
                <option value="all">All Levels</option>
                {levels.sort().map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
            {/* Category */}
            <div>
              <label className={`block text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`block w-full p-2 text-sm text-gray-700 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600`}
              >
                <option value="all">All Categories</option>
                {categories.filter(c => c !== 'all').sort().map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            {/* View Mode Toggle */}
            <div className="flex items-end gap-2 mt-6 md:mt-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 rounded font-semibold border ${viewMode === 'grid' ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white border-green-500' : isDarkMode ? 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300'}`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 rounded font-semibold border ${viewMode === 'list' ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white border-green-500' : isDarkMode ? 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 border-gray-300 hover:bg-gray-300'}`}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Topics Grid/List */}
        <div className={`${viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}`}>
          {filteredTopics.map((topic, index) => (
            <div
              key={index}
              className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden`}
              style={{ animation: `fadeInUp 0.5s ${index * 0.05}s both` }}
            >
              {viewMode === 'grid' ? (
                <>
                  {/* Header with Level Badge and Category */}
                  <div className="relative p-4 pb-0">
                    <div className="flex items-start justify-between mb-3">
                      {/* Level Badge */}
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${topic.level === 'A1' ? 'bg-green-100 text-green-800' :
                          topic.level === 'A2' ? 'bg-blue-100 text-blue-800' :
                            topic.level === 'B1' ? 'bg-yellow-100 text-yellow-800' :
                              topic.level === 'B2' ? 'bg-orange-100 text-orange-800' :
                                'bg-red-100 text-red-800'
                          }`}>
                          {topic.level}
                        </span>
                        <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {topic.difficulty}
                        </span>
                      </div>
                      {/* Category Tag */}
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                        {topic.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-4 pb-4">
                    {/* Title */}
                    <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2 leading-tight`}>
                      {topic.title}
                    </h3>

                    {/* Description */}
                    <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} text-sm mb-3 leading-relaxed`}>
                      {topic.description}
                    </p>

                    {/* Example */}
                    <div className="mb-4">
                      <div className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mb-1`}>
                        Example:
                      </div>
                      <div className={`text-sm ${isDarkMode ? 'text-blue-300' : 'text-blue-600'} italic`}>
                        {topic.examples}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className={`flex items-center justify-between text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mb-6`}>
                      <span>{topic.worksheets} worksheets</span>
                      <span>{topic.exercises} exercises</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedExerciseId(findExerciseForTopic(topic))}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors duration-200"
                      >
                        Practice Now
                      </button>
                      <button
                        onClick={() => handleOpenTopicModal(topic)}
                        className={`flex-1 border ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors duration-200`}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* List View */
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mr-3`}>
                          {topic.title}
                        </h3>
                        <span className={`px-2 py-1 rounded text-xs font-bold ${topic.level === 'A1' ? 'bg-green-100 text-green-800' :
                          topic.level === 'A2' ? 'bg-blue-100 text-blue-800' :
                            topic.level === 'B1' ? 'bg-yellow-100 text-yellow-800' :
                              topic.level === 'B2' ? 'bg-orange-100 text-orange-800' :
                                'bg-red-100 text-red-800'
                          }`}>
                          {topic.level}
                        </span>
                        <span className="ml-2 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                          {topic.category}
                        </span>
                      </div>
                      <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-2 text-sm`}>
                        {topic.description}
                      </p>
                      <div className={`text-sm ${isDarkMode ? 'text-blue-300' : 'text-blue-600'} italic mb-2`}>
                        <strong>Example:</strong> {topic.examples}
                      </div>
                      <div className={`flex items-center space-x-4 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>{topic.worksheets} worksheets</span>
                        <span>{topic.exercises} exercises</span>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => setSelectedExerciseId(findExerciseForTopic(topic))}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                      >
                        Practice Now
                      </button>
                      <button
                        onClick={() => handleOpenTopicModal(topic)}
                        className={`border ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200`}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Grammar Rules & Solutions Section */}
        <div className="mt-16">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className={`rounded-xl p-6 ${isDarkMode ? 'bg-blue-900/30 text-blue-100' : 'bg-blue-50'} border border-blue-200`}>
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><FaBook className="text-yellow-500" /> Teacher's Grammar Rules & Solutions</h3>
              <div className="mb-4 text-base">
                <strong>Rules:</strong>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Every sentence must start with a capital letter and end with a full stop, question mark, or exclamation mark.</li>
                  <li>Use the correct tense for the time of the action (present, past, future).</li>
                  <li>Subject and verb must agree in number (e.g., He <span className="text-green-500">plays</span>, They <span className="text-green-500">play</span>).</li>
                  <li>Use articles (a, an, the) correctly before nouns.</li>
                  <li>Adjectives come before the noun they describe (e.g., a <span className="text-green-500">big</span> house).</li>
                  <li>Use prepositions (in, on, at, to, for, etc.) correctly in context.</li>
                  <li>Pronouns must match the noun they replace in number and gender.</li>
                  <li>Use correct word order: Subject + Verb + Object.</li>
                </ul>
              </div>
              <div className="mb-4 text-base">
                <strong>Sample Questions:</strong>
                <ol className="list-decimal pl-6 mt-2 space-y-1">
                  <li>Rewrite the sentence with correct grammar: <span className="italic">he go to school every day</span></li>
                  <li>Fill in the blank: <span className="italic">She ____ (to be) happy yesterday.</span></li>
                  <li>Choose the correct option: <span className="italic">There (is/are) many books on the table.</span></li>
                  <li>Correct the error: <span className="italic">I am agree with you.</span></li>
                  <li>Make a question: <span className="italic">She is reading a book.</span></li>
                </ol>
              </div>
              <div className="mb-4 text-base">
                <strong>Solutions:</strong>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>He goes to school every day.</li>
                  <li>She <span className="text-green-500">was</span> happy yesterday.</li>
                  <li>There <span className="text-green-500">are</span> many books on the table.</li>
                  <li>I agree with you.</li>
                  <li>Is she reading a book?</li>
                </ul>
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-200 mt-4">
                <strong>Practice:</strong> Try to write your own sentences using these rules and check your answers with the solutions above!
              </div>
            </div>
            {/* Tips Section */}
            <div className={`rounded-xl p-6 ${isDarkMode ? 'bg-green-900/30 text-green-100' : 'bg-green-50'} border border-green-200`}>
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><FaStar className="text-yellow-500" /> Grammar Mastery Tips</h3>
              <ul className="list-disc pl-6 space-y-2 text-base">
                <li>Practice a little every day for best results.</li>
                <li>Read example sentences to understand usage.</li>
                <li>Don’t be afraid to make mistakes—learn from them!</li>
                <li>Use the "Learn More" button to get detailed explanations.</li>
                <li>Try different levels and categories to challenge yourself.</li>
                <li>Track your progress and celebrate your achievements!</li>
                <li>Bookmark your favorite topics for quick revision.</li>
                <li>Complete the daily challenge to earn badges!</li>
              </ul>
            </div>
          </div>
        </div>

        {/* No Results */}
        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>No grammar topics found</h3>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Try adjusting your search criteria or filters.</p>
          </div>
        )}

        {/* Bookmarked Topics Section */}
        {bookmarked.length > 0 && (
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4 text-green-700 font-bold text-lg"><FaBookmark className="text-yellow-400" /> Bookmarked Topics</div>
            <div className="grid md:grid-cols-2 gap-4">
              {bookmarked.map((title, i) => {
                const topic = grammarTopics.find(t => t.title === title)
                if (!topic) return null
                return (
                  <div key={i} className={`rounded-lg p-4 shadow border ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-green-200 text-green-900'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold">{topic.title}</span>
                      <button
                        className="text-yellow-400 hover:text-yellow-600 text-xl"
                        onClick={() => toggleBookmark(topic.title)}
                        title="Remove Bookmark"
                      >
                        <FaBookmark />
                      </button>
                    </div>
                    <div className="text-sm mb-2">{topic.description}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded">{topic.level}</span>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">{topic.category}</span>
                    </div>
                    <button
                      className="mt-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                      onClick={() => setSelectedExerciseId(findExerciseForTopic(topic))}
                    >
                      Practice
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Master Grammar?
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of students improving their English grammar skills
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center bg-white text-green-600 hover:bg-gray-100 px-6 py-2 rounded-lg font-bold transition-colors"
          >
            Start Learning Today
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
        {/* Topic Modal */}
        {showTopicModal && selectedTopic && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
            <div className={`w-full max-w-lg mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8 relative animate-fadeIn`}>
              <button
                onClick={handleCloseTopicModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl font-bold focus:outline-none"
                aria-label="Close"
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold mb-2 text-green-700 dark:text-green-300">{selectedTopic.title}</h2>
              <div className="mb-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="mr-2">Level: <span className="font-semibold">{selectedTopic.level}</span></span>
                <span className="mr-2">Difficulty: <span className="font-semibold">{selectedTopic.difficulty}</span></span>
                <span>Category: <span className="font-semibold">{selectedTopic.category}</span></span>
              </div>
              <p className="mb-4 text-gray-700 dark:text-gray-200">{selectedTopic.description}</p>
              <div className="mb-4">
                <span className="font-semibold text-gray-700 dark:text-gray-200">Example:</span> <span className="text-gray-600 dark:text-gray-300">{selectedTopic.examples}</span>
              </div>
              <div className="mb-4">
                <span className="font-semibold text-gray-700 dark:text-gray-200">Key Points:</span>
                <ul className="list-disc ml-6 mt-1 text-gray-600 dark:text-gray-300">
                  {selectedTopic.keyPoints.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center space-x-4 mt-6">
                <button
                  onClick={() => {
                    setSelectedExerciseId(findExerciseForTopic(selectedTopic));
                    handleCloseTopicModal();
                  }}
                  className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                >
                  Practice This Topic
                </button>
                <button
                  onClick={handleCloseTopicModal}
                  className="flex-1 border-2 border-green-500 text-green-600 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div> {/* Close max-w-7xl container */}
    </div>
  );
}

export default Grammar;
