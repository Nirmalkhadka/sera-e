import React from 'react';
import { FaVolumeUp } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';

function VocabularyDetail({ word, onBack }) {
  const { isDarkMode } = useTheme ? useTheme() : { isDarkMode: false };

  return (
    <div className={`max-w-2xl mx-auto rounded-xl shadow-lg p-8 ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'}`}>
      {/* Header with Back Button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode ? 'text-blue-300 hover:text-blue-400 hover:bg-gray-800' : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to List
        </button>
        
        {word.audio && (
          <button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode ? 'text-blue-300 hover:text-blue-400 hover:bg-gray-800' : 'text-blue-500 hover:text-blue-700 hover:bg-blue-50'}`}
            onClick={e => {
              e.stopPropagation();
              new Audio(word.audio).play();
            }}
            title="Listen to pronunciation"
          >
            <FaVolumeUp />
            Listen
          </button>
        )}
      </div>

      {/* Word Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <h1 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {word.word}
          </h1>
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              word.level === 'A1' ? 'bg-green-100 text-green-700' :
              word.level === 'A2' ? 'bg-blue-100 text-blue-700' :
              word.level === 'B1' ? 'bg-yellow-100 text-yellow-700' :
              word.level === 'B2' ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              {word.level}
            </span>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
              {word.type}
            </span>
          </div>
        </div>
        
        {/* Main Definition */}
        <div className={`text-lg leading-relaxed ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
          {word.meaning}
        </div>
      </div>

      {/* Example */}
      {word.example && (
        <div className={`mb-6 p-4 rounded-lg border-l-4 ${isDarkMode ? 'bg-yellow-900/20 border-yellow-600' : 'bg-yellow-50 border-yellow-400'}`}>
          <div className={`text-sm font-semibold mb-2 ${isDarkMode ? 'text-yellow-300' : 'text-yellow-700'}`}>
            Example:
          </div>
          <div className={`italic text-base ${isDarkMode ? 'text-yellow-100' : 'text-gray-800'}`}>
            "{word.example}"
          </div>
        </div>
      )}

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Synonyms */}
        {word.synonyms && word.synonyms.length > 0 && (
          <div className="space-y-3">
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Synonyms
            </h3>
            <div className="flex flex-wrap gap-2">
              {word.synonyms.map((syn, i) => (
                <span key={i} className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-medium">
                  {syn}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Antonyms */}
        {word.antonyms && word.antonyms.length > 0 && (
          <div className="space-y-3">
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Antonyms
            </h3>
            <div className="flex flex-wrap gap-2">
              {word.antonyms.map((ant, i) => (
                <span key={i} className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm font-medium">
                  {ant}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Usage */}
      {word.usage && (
        <div className="mt-6 space-y-3">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Usage
          </h3>
          <p className={`text-base leading-relaxed ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
            {word.usage}
          </p>
        </div>
      )}

      {/* Tip */}
      {word.tip && (
        <div className={`mt-6 p-4 rounded-lg border-l-4 ${isDarkMode ? 'bg-blue-900/20 border-blue-600' : 'bg-blue-50 border-blue-400'}`}>
          <div className={`text-sm font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            💡 Learning Tip:
          </div>
          <div className={`text-base ${isDarkMode ? 'text-blue-200' : 'text-blue-800'}`}>
            {word.tip}
          </div>
        </div>
      )}

      {/* Related Words */}
      {word.related && word.related.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Related Words
          </h3>
          <div className="flex flex-wrap gap-2">
            {word.related.map((rel, i) => (
              <span key={i} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium">
                {rel}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default VocabularyDetail;