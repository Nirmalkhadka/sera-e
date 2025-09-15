function TipsSection({ isDarkMode }) {
  return (
    <div className={`mt-10 rounded-xl p-6 ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-blue-50'} border border-blue-200`}>
      <h3 className="text-xl font-bold mb-3">Reading Tips for PT/English Exams</h3>
      <ul className="list-disc pl-6 space-y-2 text-base">
        <li>Read the questions before the text to know what to look for.</li>
        <li>Underline or highlight keywords in the text.</li>
        <li>Don’t spend too long on one question—move on and come back if needed.</li>
        <li>Look for synonyms and paraphrased ideas, not just exact words.</li>
        <li>Practice with different text types: stories, articles, emails, and reports.</li>
        <li>Check your answers and learn from your mistakes.</li>
      </ul>
    </div>
  );
}

export default TipsSection;