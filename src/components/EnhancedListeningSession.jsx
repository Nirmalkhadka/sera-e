import { useState, useRef, useEffect } from 'react'
import { FaPlay, FaPause, FaStop, FaVolumeUp, FaVolumeDown, FaRedo, FaCheck, FaTimes, FaLightbulb, FaEye, FaEyeSlash, FaClock, FaHeadphones, FaBookmark, FaDownload } from 'react-icons/fa'

function EnhancedListeningSession({ exercise, onBack }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [showTranscript, setShowTranscript] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [startTime, setStartTime] = useState(null)
  const [completionTime, setCompletionTime] = useState(null)
  const [showHints, setShowHints] = useState({})
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [listeningCount, setListeningCount] = useState(0)
  const [speechSynthesis, setSpeechSynthesis] = useState(null)
  const [isTextToSpeechSupported, setIsTextToSpeechSupported] = useState(false)
  const [simulatedProgress, setSimulatedProgress] = useState(0)

  const audioRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    setStartTime(Date.now())
    // Check for text-to-speech support
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis)
      setIsTextToSpeechSupported(true)
    }
    
    // Calculate estimated duration based on transcript length
    const words = exercise.transcript.split(' ').length
    const estimatedDuration = Math.max(60, words * 0.5) // Roughly 2 words per second
    setDuration(estimatedDuration)
  }, [])

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (speechSynthesis) {
        speechSynthesis.cancel()
      }
    }
  }, [])

  const togglePlayPause = () => {
    if (isPlaying) {
      // Stop current playback
      if (speechSynthesis) {
        speechSynthesis.cancel()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      setIsPlaying(false)
    } else {
      // Start playback
      setListeningCount(prev => prev + 1)
      startTextToSpeech()
      setIsPlaying(true)
    }
  }

  const startTextToSpeech = () => {
    if (!isTextToSpeechSupported) {
      // Fallback to simulated playback
      startSimulatedPlayback()
      return
    }

    const utterance = new SpeechSynthesisUtterance(exercise.transcript)
    utterance.rate = playbackRate
    utterance.volume = volume
    
    // Find English voice
    const voices = speechSynthesis.getVoices()
    const englishVoice = voices.find(voice => voice.lang.startsWith('en')) || voices[0]
    if (englishVoice) {
      utterance.voice = englishVoice
    }

    utterance.onstart = () => {
      startProgressTracking()
    }

    utterance.onend = () => {
      setIsPlaying(false)
      setCurrentTime(duration)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    utterance.onerror = () => {
      console.log('Speech synthesis error, falling back to simulation')
      startSimulatedPlayback()
    }

    speechSynthesis.speak(utterance)
  }

  const startSimulatedPlayback = () => {
    const startTime = Date.now()
    const targetDuration = duration * 1000 // Convert to milliseconds
    
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / targetDuration, 1)
      const newCurrentTime = progress * duration
      
      setCurrentTime(newCurrentTime)
      
      if (progress >= 1) {
        setIsPlaying(false)
        clearInterval(intervalRef.current)
      }
    }, 100) // Update every 100ms
  }

  const startProgressTracking = () => {
    const startTime = Date.now()
    
    intervalRef.current = setInterval(() => {
      if (!isPlaying) {
        clearInterval(intervalRef.current)
        return
      }
      
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      setCurrentTime(elapsed)
      
      if (progress >= 1) {
        setIsPlaying(false)
        clearInterval(intervalRef.current)
      }
    }, 100)
  }

  const stopAudio = () => {
    if (speechSynthesis) {
      speechSynthesis.cancel()
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    setCurrentTime(0)
    setIsPlaying(false)
  }

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value
    setVolume(newVolume)
  }

  const handlePlaybackRateChange = (rate) => {
    setPlaybackRate(rate)
    // If currently playing, restart with new rate
    if (isPlaying) {
      if (speechSynthesis) {
        speechSynthesis.cancel()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      setTimeout(() => {
        startTextToSpeech()
      }, 100)
    }
  }

  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * duration
    setCurrentTime(newTime)
    
    // If playing, restart from new position
    if (isPlaying) {
      if (speechSynthesis) {
        speechSynthesis.cancel()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      // Note: Seeking in TTS is limited, so we restart from beginning
      setTimeout(() => {
        startTextToSpeech()
      }, 100)
    }
  }

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const submitAnswers = () => {
    let correctCount = 0
    exercise.questions.forEach(question => {
      const userAnswer = answers[question.id]
      if (question.type === 'multiple-choice' && userAnswer === question.correct) {
        correctCount++
      } else if (question.type === 'true-false' && userAnswer === question.correct) {
        correctCount++
      } else if (question.type === 'open-ended' && userAnswer && userAnswer.trim().length > 10) {
        correctCount++ // Basic validation for open-ended
      }
    })
    
    setScore(correctCount)
    setCompletionTime(Date.now())
    setShowResults(true)
  }

  const resetSession = () => {
    setAnswers({})
    setCurrentQuestion(0)
    setShowResults(false)
    setScore(0)
    setStartTime(Date.now())
    setCompletionTime(null)
    setShowHints({})
    stopAudio()
  }

  const toggleHint = (questionId) => {
    setShowHints(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }))
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getScoreColor = () => {
    const percentage = (score / exercise.questions.length) * 100
    if (percentage >= 80) return 'text-green-500'
    if (percentage >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  if (showResults) {
    const totalTime = completionTime - startTime
    const percentage = Math.round((score / exercise.questions.length) * 100)
    
    return (
      <div className="min-h-screen bg-primary">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white mb-8">
            <h1 className="text-3xl font-bold mb-2">🎉 Listening Session Complete!</h1>
            <p className="text-white/90">{exercise.title}</p>
          </div>

          {/* Results */}
          <div className="bg-secondary rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Your Results</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className={`text-3xl font-bold ${getScoreColor()}`}>
                  {score}/{exercise.questions.length}
                </div>
                <div className="text-secondary">Score</div>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-blue-500">
                  {percentage}%
                </div>
                <div className="text-secondary">Accuracy</div>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-purple-500">
                  {Math.round(totalTime / 1000)}s
                </div>
                <div className="text-secondary">Time Taken</div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="space-y-4">
              {exercise.questions.map((question, index) => {
                const userAnswer = answers[question.id]
                const isCorrect = question.type === 'multiple-choice' 
                  ? userAnswer === question.correct
                  : question.type === 'true-false'
                  ? userAnswer === question.correct
                  : userAnswer && userAnswer.trim().length > 10

                return (
                  <div key={question.id} className="border border-primary/10 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        isCorrect ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {isCorrect ? <FaCheck className="text-white text-sm" /> : <FaTimes className="text-white text-sm" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-primary mb-2">
                          {index + 1}. {question.question}
                        </p>
                        {question.type === 'multiple-choice' && (
                          <div className="space-y-1">
                            <p className="text-sm text-secondary">
                              Your answer: {question.options[userAnswer] || 'Not answered'}
                            </p>
                            <p className="text-sm text-green-600">
                              Correct answer: {question.options[question.correct]}
                            </p>
                          </div>
                        )}
                        {question.type === 'true-false' && (
                          <div className="space-y-1">
                            <p className="text-sm text-secondary">
                              Your answer: {userAnswer?.toString() || 'Not answered'}
                            </p>
                            <p className="text-sm text-green-600">
                              Correct answer: {question.correct.toString()}
                            </p>
                          </div>
                        )}
                        {question.type === 'open-ended' && (
                          <div className="space-y-1">
                            <p className="text-sm text-secondary">
                              Your answer: {userAnswer || 'Not answered'}
                            </p>
                            <p className="text-sm text-green-600">
                              Sample answer: {question.sampleAnswer}
                            </p>
                          </div>
                        )}
                        <p className="text-sm text-blue-600 mt-2">
                          💡 {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={resetSession}
                className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <FaRedo className="mr-2" />
                Try Again
              </button>
              <button
                onClick={onBack}
                className="flex items-center px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Back to Exercises
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{exercise.title}</h1>
              <p className="text-white/90">{exercise.description}</p>
              <div className="flex items-center gap-4 mt-3 text-sm">
                <span className="flex items-center">
                  <FaClock className="mr-1" />
                  {exercise.duration}
                </span>
                <span className="flex items-center">
                  <FaHeadphones className="mr-1" />
                  {exercise.category}
                </span>
                <span className="bg-white/20 px-2 py-1 rounded">
                  {exercise.level} - {exercise.difficulty}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-3 rounded-lg transition-colors ${
                  isBookmarked ? 'bg-yellow-500' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                <FaBookmark />
              </button>
              <button
                onClick={onBack}
                className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                Back
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Audio Player */}
          <div className="lg:col-span-2">
            <div className="bg-secondary rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-primary mb-4">🎧 Audio Player</h3>
              
              {/* Text-to-Speech Audio Player */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300">
                  <FaVolumeUp className="text-blue-500" />
                  <span>
                    {isTextToSpeechSupported 
                      ? 'Using Text-to-Speech for audio playback' 
                      : 'Using simulated audio playback'}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={duration ? (currentTime / duration) * 100 : 0}
                  onChange={handleSeek}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-secondary mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <button
                  onClick={togglePlayPause}
                  className="flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>
                <button
                  onClick={stopAudio}
                  className="flex items-center justify-center w-10 h-10 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors"
                >
                  <FaStop />
                </button>
              </div>

              {/* Volume and Speed Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FaVolumeDown />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-20"
                  />
                  <FaVolumeUp />
                </div>
                <div className="flex gap-2">
                  {[0.5, 0.75, 1, 1.25, 1.5].map(rate => (
                    <button
                      key={rate}
                      onClick={() => handlePlaybackRateChange(rate)}
                      className={`px-3 py-1 rounded text-sm transition-colors ${
                        playbackRate === rate 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-primary/10 text-primary hover:bg-primary/20'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Listening Stats */}
              <div className="mt-4 p-3 bg-primary/5 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary">Listening Count: {listeningCount}</span>
                  <span className="text-secondary">Session Time: {startTime ? Math.round((Date.now() - startTime) / 1000) : 0}s</span>
                </div>
              </div>
            </div>

            {/* Transcript */}
            <div className="bg-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary">📝 Transcript</h3>
                <button
                  onClick={() => setShowTranscript(!showTranscript)}
                  className="flex items-center px-3 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                >
                  {showTranscript ? <FaEyeSlash className="mr-2" /> : <FaEye className="mr-2" />}
                  {showTranscript ? 'Hide' : 'Show'} Transcript
                </button>
              </div>
              
              {showTranscript && (
                <div className="bg-primary/5 rounded-lg p-4">
                  <p className="text-secondary leading-relaxed whitespace-pre-line">
                    {exercise.transcript}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Questions Panel */}
          <div className="bg-secondary rounded-xl p-6">
            <h3 className="text-xl font-bold text-primary mb-4">❓ Comprehension Questions</h3>
            
            <div className="space-y-6">
              {exercise.questions.map((question, index) => (
                <div key={question.id} className="border border-primary/10 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <p className="font-semibold text-primary">
                      {index + 1}. {question.question}
                    </p>
                    <button
                      onClick={() => toggleHint(question.id)}
                      className="text-yellow-500 hover:text-yellow-600"
                    >
                      <FaLightbulb />
                    </button>
                  </div>

                  {question.type === 'multiple-choice' && (
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => (
                        <label key={optionIndex} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={optionIndex}
                            onChange={(e) => handleAnswerChange(question.id, parseInt(e.target.value))}
                            className="mr-3"
                          />
                          <span className="text-secondary">{option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === 'true-false' && (
                    <div className="space-y-2">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value="true"
                          onChange={(e) => handleAnswerChange(question.id, true)}
                          className="mr-3"
                        />
                        <span className="text-secondary">True</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value="false"
                          onChange={(e) => handleAnswerChange(question.id, false)}
                          className="mr-3"
                        />
                        <span className="text-secondary">False</span>
                      </label>
                    </div>
                  )}

                  {question.type === 'open-ended' && (
                    <textarea
                      placeholder="Type your answer here..."
                      value={answers[question.id] || ''}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className="w-full p-3 border border-primary/20 rounded-lg bg-primary/5 text-primary resize-none"
                      rows="3"
                    />
                  )}

                  {showHints[question.id] && (
                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-yellow-800 text-sm">
                        💡 {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <button
              onClick={submitAnswers}
              disabled={Object.keys(answers).length < exercise.questions.length}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answers
            </button>
          </div>
        </div>

        {/* Vocabulary Section */}
        <div className="mt-8 bg-secondary rounded-xl p-6">
          <h3 className="text-xl font-bold text-primary mb-4">📚 Key Vocabulary</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exercise.vocabulary.map((vocab, index) => (
              <div key={index} className="bg-primary/5 rounded-lg p-4">
                <div className="font-semibold text-primary">{vocab.word}</div>
                <div className="text-sm text-blue-600 mb-1">{vocab.pronunciation}</div>
                <div className="text-sm text-secondary">{vocab.definition}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancedListeningSession
