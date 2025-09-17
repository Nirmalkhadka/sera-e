import React, { useState } from 'react'

function ReadingDetail({ reading, onBack }) {
  const [answers, setAnswers] = useState({})
  const [feedback, setFeedback] = useState({})

  const handleAnswer = (idx, value) => {
    setAnswers({ ...answers, [idx]: value })
    const correct = reading.questions[idx].answer
    setFeedback({
      ...feedback,
      [idx]: value.trim().toLowerCase() === correct.trim().toLowerCase() ? 'Correct!' : 'Incorrect!',
    })
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6">
      <button onClick={onBack} className="mb-4 text-blue-600 underline">Back</button>
      <img src={reading.image} alt={reading.title} className="w-full h-48 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold mb-2">{reading.title}</h2>
      {/* Audio Support */}
      {reading.audio && (
        <audio controls className="mb-4 w-full">
          <source src={reading.audio} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      )}
      <p className="mb-4">{reading.text}</p>
      {/* Glossary */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Glossary</h3>
        <ul className="list-disc ml-6">
          {reading.glossary.map((g, i) => (
            <li key={i}><b>{g.word}:</b> {g.meaning}</li>
          ))}
        </ul>
      </div>
      {/* Questions */}
      <div>
        <h3 className="font-semibold mb-2">Questions</h3>
        {reading.questions.map((q, idx) => (
          <div key={idx} className="mb-4">
            <p className="mb-1">{idx + 1}. {q.q}</p>
            {/* Multiple-choice */}
            {q.options && (
              <div>
                {q.options.map((opt, oidx) => (
                  <label key={oidx} className="block">
                    <input
                      type="radio"
                      name={`q${idx}`}
                      value={opt}
                      checked={answers[idx] === opt}
                      onChange={() => handleAnswer(idx, opt)}
                      className="mr-2"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}
            {/* True/False */}
            {q.type === 'true-false' && (
              <div>
                {['True', 'False'].map((opt, oidx) => (
                  <label key={oidx} className="block">
                    <input
                      type="radio"
                      name={`q${idx}`}
                      value={opt}
                      checked={answers[idx] === opt}
                      onChange={() => handleAnswer(idx, opt)}
                      className="mr-2"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}
            {/* Short answer */}
            {q.type === 'short-answer' && (
              <input
                type="text"
                value={answers[idx] || ''}
                onChange={e => handleAnswer(idx, e.target.value)}
                className="border rounded px-2 py-1 mt-1"
              />
            )}
            {/* Fill in the blanks */}
            {q.type === 'fill-blank' && (
              <input
                type="text"
                value={answers[idx] || ''}
                onChange={e => handleAnswer(idx, e.target.value)}
                className="border rounded px-2 py-1 mt-1"
              />
            )}
            {/* Feedback */}
            {feedback[idx] && (
              <div className={`mt-1 ${feedback[idx] === 'Correct!' ? 'text-green-600' : 'text-red-600'}`}>
                {feedback[idx]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReadingDetail