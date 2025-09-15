import { FaVolumeUp } from 'react-icons/fa';

function VocabularyCard({ word, onSelect }) {
  return (
    <div
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 relative group"
      onClick={() => onSelect(word.id)}
    >
      <img
        src={word.image}
        alt={word.word}
        className="w-full h-32 object-cover rounded mb-2 group-hover:opacity-90 transition"
      />
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-bold text-lg">{word.word}</h4>
        {word.audio && (
          <button
            className="text-blue-500 hover:text-blue-700 ml-2"
            onClick={e => {
              e.stopPropagation();
              new Audio(word.audio).play();
            }}
            title="Listen"
          >
            <FaVolumeUp />
          </button>
        )}
      </div>
      <p className="text-gray-600 text-sm mb-1">{word.meaning.slice(0, 40)}...</p>
      <div className="flex flex-wrap gap-2 text-xs mb-1">
        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{word.type}</span>
        {word.synonyms && word.synonyms.length > 0 && (
          <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded">
            Syn: {word.synonyms.slice(0, 2).join(', ')}
          </span>
        )}
      </div>
      {/* Animation: Show full meaning on hover */}
      <div className="absolute inset-0 bg-white bg-opacity-95 rounded-xl p-4 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <h4 className="font-bold text-lg mb-2">{word.word}</h4>
        <p className="text-gray-700 text-sm mb-2">{word.meaning}</p>
        {word.example && (
          <p className="italic text-gray-500 text-xs mb-2">"{word.example}"</p>
        )}
        {word.antonyms && word.antonyms.length > 0 && (
          <p className="text-xs text-red-600">Antonyms: {word.antonyms.join(', ')}</p>
        )}
      </div>
    </div>
  );
}

export default VocabularyCard;