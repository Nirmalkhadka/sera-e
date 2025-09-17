function ScoreDisplay({ questions, userAnswers }) {
  const score = questions.filter((q, i) => userAnswers[i] === q.answer).length;
  return (
    <div className="mt-6 text-center">
      <span className="text-lg font-bold text-green-700">
        Score: {score} / {questions.length}
      </span>
    </div>
  );
}

export default ScoreDisplay;