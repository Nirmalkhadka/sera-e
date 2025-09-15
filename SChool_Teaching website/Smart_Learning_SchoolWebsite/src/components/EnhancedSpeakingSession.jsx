import { useState, useRef, useEffect } from 'react'
import { FaMicrophone, FaStop, FaPlay, FaPause, FaRedo, FaCheck, FaTimes, FaLightbulb, FaVolumeUp, FaDownload, FaBookmark, FaClock, FaComments } from 'react-icons/fa'

function EnhancedSpeakingSession({ exercise, onBack }) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordedAudio, setRecordedAudio] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0)
  const [responses, setResponses] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [startTime, setStartTime] = useState(null)
  const [completionTime, setCompletionTime] = useState(null)
  const [showTips, setShowTips] = useState(true)
  const [showPronunciation, setShowPronunciation] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [mediaRecorder, setMediaRecorder] = useState(null)
  const [audioChunks, setAudioChunks] = useState([])
  const [isRecordingSupported, setIsRecordingSupported] = useState(false)
  const [practiceMode, setPracticeMode] = useState('guided') // guided, free, pronunciation

  const audioRef = useRef(null)
  const recordingTimerRef = useRef(null)

  useEffect(() => {
    setStartTime(Date.now())
    checkRecordingSupport()
  }, [])

  const checkRecordingSupport = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        setIsRecordingSupported(true)
      }
    } catch (error) {
      console.log('Recording not supported:', error)
      setIsRecordingSupported(false)
    }
  }

  const startRecording = async () => {
    if (!isRecordingSupported) {
      alert('Recording is not supported in your browser. Please use a modern browser like Chrome, Firefox, or Safari.')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setAudioChunks(prev => [...prev, event.data])
        }
      }

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' })
        const audioUrl = URL.createObjectURL(audioBlob)
        setRecordedAudio(audioUrl)
        setResponses(prev => ({
          ...prev,
          [currentPromptIndex]: {
            audioUrl,
            duration: recordingTime,
            timestamp: Date.now()
          }
        }))
        stream.getTracks().forEach(track => track.stop())
      }

      setMediaRecorder(recorder)
      setAudioChunks([])
      recorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (error) {
      console.error('Error starting recording:', error)
      alert('Could not access microphone. Please check your browser permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop()
    }
    setIsRecording(false)
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current)
    }
  }

  const playRecording = () => {
    if (recordedAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const nextPrompt = () => {
    if (currentPromptIndex < exercise.prompts.length - 1) {
      setCurrentPromptIndex(prev => prev + 1)
      setRecordedAudio(null)
      setRecordingTime(0)
    } else {
      completeSession()
    }
  }

  const previousPrompt = () => {
    if (currentPromptIndex > 0) {
      setCurrentPromptIndex(prev => prev - 1)
      const prevResponse = responses[currentPromptIndex - 1]
      if (prevResponse) {
        setRecordedAudio(prevResponse.audioUrl)
      }
    }
  }

  const completeSession = () => {
    setCompletionTime(Date.now())
    setShowResults(true)
  }

  const resetSession = () => {
    setCurrentPromptIndex(0)
    setResponses({})
    setRecordedAudio(null)
    setShowResults(false)
    setStartTime(Date.now())
    setCompletionTime(null)
    setRecordingTime(0)
  }

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      const voices = speechSynthesis.getVoices()
      const englishVoice = voices.find(voice => voice.lang.startsWith('en')) || voices[0]
      if (englishVoice) {
        utterance.voice = englishVoice
      }
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (showResults) {
    const totalTime = completionTime - startTime
    const completedPrompts = Object.keys(responses).length
    const completionRate = Math.round((completedPrompts / exercise.prompts.length) * 100)

    return (
      <div className="min-h-screen bg-primary">
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white mb-8">
            <h1 className="text-3xl font-bold mb-2">🎉 Speaking Session Complete!</h1>
            <p className="text-white/90">{exercise.title}</p>
          </div>

          {/* Results */}
          <div className="bg-secondary rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Your Speaking Performance</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-green-500">
                  {completedPrompts}/{exercise.prompts.length}
                </div>
                <div className="text-secondary">Prompts Completed</div>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-blue-500">
                  {completionRate}%
                </div>
                <div className="text-secondary">Completion Rate</div>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-purple-500">
                  {Math.round(totalTime / 1000)}s
                </div>
                <div className="text-secondary">Total Time</div>
              </div>
            </div>

            {/* Recordings Review */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-primary">Your Recordings</h3>
              {exercise.prompts.map((prompt, index) => {
                const response = responses[index]
                return (
                  <div key={index} className="border border-primary/10 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-primary mb-2">
                          {index + 1}. {prompt}
                        </p>
                        {response ? (
                          <div className="flex items-center gap-3">
                            <audio 
                              controls 
                              src={response.audioUrl}
                              className="flex-1"
                            />
                            <span className="text-sm text-secondary">
                              {formatTime(response.duration)}
                            </span>
                          </div>
                        ) : (
                          <p className="text-secondary text-sm">No recording</p>
                        )}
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
                Practice Again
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
      <div className="max-w-8xl mx-auto px-4 lg:px-32 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white mb-8">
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
                  <FaComments className="mr-1" />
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
          {/* Main Speaking Area */}
          <div className="lg:col-span-2">
            {/* Progress */}
            <div className="bg-secondary rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary">Progress</h3>
                <span className="text-secondary">
                  {currentPromptIndex + 1} of {exercise.prompts.length}
                </span>
              </div>
              <div className="w-full bg-primary/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentPromptIndex + 1) / exercise.prompts.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Current Prompt */}
            <div className="bg-secondary rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary">🎯 Speaking Prompt</h3>
                <button
                  onClick={() => speakText(exercise.prompts[currentPromptIndex])}
                  className="flex items-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <FaVolumeUp className="mr-2" />
                  Listen
                </button>
              </div>
              
              <div className="bg-primary/5 rounded-lg p-4 mb-4">
                <p className="text-lg text-primary font-medium">
                  {exercise.prompts[currentPromptIndex]}
                </p>
              </div>

              {/* Recording Controls */}
              <div className="flex items-center justify-center gap-4 mb-4">
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    disabled={!isRecordingSupported}
                    className="flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaMicrophone className="text-xl" />
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="flex items-center justify-center w-16 h-16 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors"
                  >
                    <FaStop className="text-xl" />
                  </button>
                )}
                
                {recordedAudio && (
                  <button
                    onClick={playRecording}
                    className="flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                  >
                    {isPlaying ? <FaPause /> : <FaPlay />}
                  </button>
                )}
              </div>

              {/* Recording Status */}
              <div className="text-center mb-4">
                {isRecording && (
                  <div className="flex items-center justify-center gap-2 text-green-500">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span>Recording... {formatTime(recordingTime)}</span>
                  </div>
                )}
                {recordedAudio && !isRecording && (
                  <div className="text-green-500">
                    ✓ Recording complete! Duration: {formatTime(recordingTime)}
                  </div>
                )}
                {!isRecordingSupported && (
                  <div className="text-yellow-600">
                    ⚠️ Recording not supported. Please use a modern browser.
                  </div>
                )}
              </div>

              {/* Hidden audio element for playback */}
              {recordedAudio && (
                <audio
                  ref={audioRef}
                  src={recordedAudio}
                  onEnded={() => setIsPlaying(false)}
                  style={{ display: 'none' }}
                />
              )}

              {/* Navigation */}
              <div className="flex justify-between">
                <button
                  onClick={previousPrompt}
                  disabled={currentPromptIndex === 0}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={nextPrompt}
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors"
                >
                  {currentPromptIndex === exercise.prompts.length - 1 ? 'Complete' : 'Next'}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-secondary rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary mb-4">📋 Instructions</h3>
              <p className="text-secondary mb-4">{exercise.instructions}</p>
              
              {showTips && (
                <div className="border border-primary/20 rounded-lg p-4">
                  <h4 className="font-semibold text-primary mb-2">💡 Tips</h4>
                  <ul className="text-sm text-secondary space-y-1">
                    {exercise.tips.map((tip, index) => (
                      <li key={index}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Key Phrases */}
            <div className="bg-secondary rounded-xl p-6">
              <h3 className="text-xl font-bold text-primary mb-4">🗣️ Key Phrases</h3>
              <div className="space-y-2">
                {exercise.keyPhrases.map((phrase, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-primary/5 rounded">
                    <span className="text-primary">{phrase}</span>
                    <button
                      onClick={() => speakText(phrase)}
                      className="text-blue-500 hover:text-blue-600"
                    >
                      <FaVolumeUp />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pronunciation Focus */}
            <div className="bg-secondary rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-primary">🔤 Pronunciation</h3>
                <button
                  onClick={() => setShowPronunciation(!showPronunciation)}
                  className="text-blue-500 hover:text-blue-600"
                >
                  {showPronunciation ? 'Hide' : 'Show'}
                </button>
              </div>
              
              {showPronunciation && (
                <div className="space-y-3">
                  {exercise.pronunciationFocus.map((item, index) => (
                    <div key={index} className="border border-primary/10 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-primary">{item.word}</span>
                        <button
                          onClick={() => speakText(item.word)}
                          className="text-blue-500 hover:text-blue-600"
                        >
                          <FaVolumeUp />
                        </button>
                      </div>
                      <div className="text-sm text-blue-600 mb-1">{item.phonetic}</div>
                      <div className="text-sm text-secondary">{item.tip}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnhancedSpeakingSession
