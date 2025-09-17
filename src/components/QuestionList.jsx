function QuestionList({ questions, userAnswers, showResults, onAnswer, isDarkMode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Comprehension Questions</h3>
      {questions.map((q, idx) => (
        <div key={idx} className="mb-4">
          <p className="font-medium mb-2">{idx + 1}. {q.q}</p>
          <div className="flex flex-wrap gap-3">
            {q.options.map(option => (
              <button
                key={option}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  userAnswers[idx] === option
                    ? 'bg-blue-600 text-white border-blue-700'
                    : isDarkMode
                    ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-blue-800'
                    : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-blue-100'
                }`}
                onClick={() => onAnswer(idx, option)}
                disabled={showResults}
              >
                {option}
              </button>
            ))}
          </div>
          {showResults && (
            <div className="mt-2">
              {userAnswers[idx] === q.answer ? (
                <span className="text-green-600 font-semibold">Correct!</span>
              ) : (
                <span className="text-red-600 font-semibold">
                  Incorrect. Correct answer: {q.answer}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default QuestionList;