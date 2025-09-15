import React, { useState } from 'react';
import vocabulary from '../data/vocabulary';
import VocabularyDetail from '../components/VocabularyDetail';

const levels = ['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function Vocabulary() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const selectedWord = vocabulary.find(w => w.id === selectedId);

  // Filter by level and search
  const filtered = vocabulary.filter(word => {
    const levelMatch = selectedLevel === 'All' || word.level === selectedLevel;
    const searchMatch =
      word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (word.synonyms && word.synonyms.join(',').toLowerCase().includes(searchTerm.toLowerCase()));
    return levelMatch && searchMatch;
  });

  return (
    <div className={`min-h-screen`}>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-8xl mx-auto px-4 lg:px-32 py-12">
          <div className="text-center">
            <div className="text-5xl mb-2">📚</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Vocabulary Mastery
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Expand your English vocabulary by level. Search, filter, and explore words. Click any word to see its meaning, example, synonyms, and more!
            </p>
          </div>
        </div>
      </div>
      <div className=" mx-auto py-8 px-2 lg:px-32">
        <h2 className="text-3xl font-bold mb-6 text-center">📚 Vocabulary Builder</h2>
        {/* Level Tabs */}
        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {levels.map(level => (
            <button
              key={level}
              className={`px-4 py-1 rounded-full font-semibold border transition-all duration-200 ${selectedLevel === level
                ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white border-green-500 shadow'
                : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-green-100'
                }`}
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>
        {/* Search & View Mode */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between">
          <input
            type="text"
            placeholder="🔍 Search word, meaning, synonym..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />

        </div>
        {/* Main Content */}
        {!selectedWord ? (
          filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <div className="text-6xl mb-4">😕</div>
              <div className="font-bold text-lg mb-2">No vocabulary found</div>
              <div>Try another search or level.</div>
            </div>
          ) : viewMode === 'grid' ? (
            /* Clean Table Layout - No Images */
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
              {/* Header */}
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="grid grid-cols-10 gap-4 items-center text-sm font-semibold text-gray-700">
                  <div className="col-span-1">#</div>
                  <div className="col-span-3">Word</div>
                  <div className="col-span-4">Meaning</div>
                  <div className="col-span-1">Type</div>
                  <div className="col-span-1">Level</div>
                </div>
              </div>

              {/* Content Rows */}
              <div className="divide-y divide-gray-100">
                {filtered.map((word, index) => (
                  <div
                    key={word.id}
                    className="group px-6 py-4 hover:bg-blue-50 transition-colors duration-200 cursor-pointer"
                    onClick={() => setSelectedId(word.id)}
                  >
                    <div className="grid grid-cols-10 gap-4 items-center">
                      {/* Index */}
                      <div className="col-span-1">
                        <span className="text-sm font-medium text-gray-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Word */}
                      <div className="col-span-3">
                        <div className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">
                          {word.word}
                        </div>
                        {word.synonyms && word.synonyms.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {word.synonyms.slice(0, 3).map((synonym, idx) => (
                              <span
                                key={idx}
                                className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                              >
                                {synonym}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Meaning */}
                      <div className="col-span-4">
                        <p className="text-gray-700 text-sm leading-relaxed">
                          {word.meaning}
                        </p>
                      </div>

                      {/* Type */}
                      <div className="col-span-1">
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                          {word.type}
                        </span>
                      </div>

                      {/* Level */}
                      <div className="col-span-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${word.level === 'A1' ? 'bg-green-100 text-green-700' :
                          word.level === 'A2' ? 'bg-blue-100 text-blue-700' :
                            word.level === 'B1' ? 'bg-yellow-100 text-yellow-700' :
                              word.level === 'B2' ? 'bg-orange-100 text-orange-700' :
                                'bg-red-100 text-red-700'
                          }`}>
                          {word.level}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Minimal List Layout - No Images */
            <div className="space-y-1">
              {filtered.map((word, index) => (
                <div
                  key={word.id}
                  className="group flex items-center py-4 px-6 hover:bg-gray-50 transition-colors duration-200 cursor-pointer border-l-4 border-transparent hover:border-blue-400"
                  onClick={() => setSelectedId(word.id)}
                >
                  {/* Index */}
                  <div className="w-8 text-sm font-medium text-gray-400 mr-6">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* Word */}
                  <div className="w-40 mr-8">
                    <div className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                      {word.word}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {word.type}
                    </div>
                  </div>

                  {/* Meaning */}
                  <div className="flex-1 mr-8">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {word.meaning}
                    </p>
                  </div>

                  {/* Synonyms */}
                  <div className="w-48 mr-6">
                    {word.synonyms && word.synonyms.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {word.synonyms.slice(0, 3).map((synonym, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                          >
                            {synonym}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-300 text-xs">No synonyms</span>
                    )}
                  </div>

                  {/* Level */}
                  <div className="w-16 mr-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${word.level === 'A1' ? 'bg-green-100 text-green-700' :
                      word.level === 'A2' ? 'bg-blue-100 text-blue-700' :
                        word.level === 'B1' ? 'bg-yellow-100 text-yellow-700' :
                          word.level === 'B2' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                      }`}>
                      {word.level}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="w-8 flex justify-center">
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <VocabularyDetail word={selectedWord} onBack={() => setSelectedId(null)} />
        )}
      </div>
    </div>
  );
}

export default Vocabulary;