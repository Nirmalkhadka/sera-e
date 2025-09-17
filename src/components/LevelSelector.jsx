function LevelSelector({ levels, selectedLevel, onChange, isDarkMode }) {
  return (
    <div className="flex justify-center gap-4 mb-8">
      {levels.map(level => (
        <button
          key={level}
          className={`px-6 py-2 rounded-lg font-bold transition-colors ${
            selectedLevel === level
              ? 'bg-green-600 text-white'
              : isDarkMode
              ? 'bg-gray-800 text-gray-200 hover:bg-green-700'
              : 'bg-gray-100 text-gray-700 hover:bg-green-100'
          }`}
          onClick={() => onChange(level)}
        >
          {level}
        </button>
      ))}
    </div>
  );
}

export default LevelSelector;;