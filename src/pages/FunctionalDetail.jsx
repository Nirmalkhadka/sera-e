import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Single source of card data for Functional topics
const topicResourceCards = {
  'describing-places': [
    {
      title: 'Describing a Town or City',
      level: 'Elementary (A1-A2)',
      time: '30 minutes',
      image: '/images/image.png',
      description: 'ESL Describing Places Worksheet - Vocabulary, Speaking, Writing and Listening Activity',
      paragraph:
        'Practice describing towns and cities with vocabulary, speaking, writing, and listening activities. Students learn key words and use them in context.',
      tag: 'Free PDF',
      link: '/sample-worksheet.pdf',
      online: true,
      pdf: true,
    },
    {
      title: 'Place Detectives',
      level: 'Pre-intermediate (A2)',
      time: '25 minutes',
      image: '/images/image.png',
      description: 'ESL Describing Places Activity - Speaking, Listening and Writing',
      paragraph:
        'Students work in pairs to solve clues and describe places, practicing speaking, listening, and writing skills.',
      tag: 'Exclusive PDF',
      link: '/sample-worksheet.pdf',
      online: false,
      pdf: true,
    },
    {
      title: 'A Day out in Tokyo',
      level: 'Intermediate (B1)',
      time: '40 minutes',
      image: '/images/image.png',
      description: 'ESL Describing Places Worksheet - Reading, Writing and Vocabulary',
      paragraph:
        'Read and write about a day out in Tokyo. Expand vocabulary and practice comprehension with engaging activities.',
      tag: 'Online',
      link: '#',
      online: true,
      pdf: false,
    },
    {
      title: 'Guess the Country',
      level: 'Upper-intermediate (B2)',
      time: '20 minutes',
      image: '/images/image.png',
      description: 'ESL Describing Places Game - Vocabulary, Speaking and Listening',
      paragraph:
        'A fun game where students guess countries based on clues, practicing vocabulary, speaking, and listening.',
      tag: 'Free PDF',
      link: '/sample-worksheet.pdf',
      online: false,
      pdf: true,
    },
  ],
  'agreeing-&-disagreeing': [
    {
      title: 'A Horrible Flight',
      level: 'Pre-intermediate (A2)',
      time: '40 minutes',
      image: '/images/image.png',
      description:
        'ESL Air Travel Worksheet - Vocabulary, Reading, and Writing Exercises: Matching, Writing and Presenting a Story - Speaking Activity: Asking and Answering Questions',
      paragraph:
        'In this comprehensive air travel vocabulary worksheet, students learn and practice words related to air travel. First, students discuss three air travel questions in pairs, then match sentences, and finally present a story.',
      tag: 'Exclusive PDF',
      link: '/sample-worksheet.pdf',
      online: true,
      pdf: true,
    },
    {
      title: 'Agree or Disagree Statements',
      level: 'Beginner (A1)',
      time: '15 minutes',
      image: '/images/image.png',
      description: 'Simple agree/disagree speaking activity for beginners.',
      paragraph: 'Short worksheet with statements for students to agree/disagree and discuss.',
      tag: 'Free PDF',
      link: '/sample-worksheet.pdf',
      online: true,
      pdf: true,
    },
    {
      title: 'Debate Circles',
      level: 'Intermediate (B1)',
      time: '30 minutes',
      image: '/images/image.png',
      description: 'Students discuss and debate statements, practicing agreeing and disagreeing.',
      tag: 'Exclusive PDF',
      link: '/sample-worksheet.pdf',
      online: false,
      pdf: true,
    },
    {
      title: 'Opinion Ladder',
      level: 'Intermediate (B1)',
      time: '25 minutes',
      image: '/images/image.png',
      description: 'Expressing agreement and disagreement in pairs and groups.',
      tag: 'Online',
      link: '#',
      online: true,
      pdf: false,
    },
    {
      title: 'Advanced Discussion Prompts',
      level: 'Advanced (C1)',
      time: '35 minutes',
      image: '/images/image.png',
      description: 'Challenging prompts for advanced students to agree/disagree and justify opinions.',
      tag: 'Free PDF',
      link: '/sample-worksheet.pdf',
      online: false,
      pdf: true,
    },
  ],
};

function CardPreviewModal({ card, onClose }) {
  if (!card) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-60 px-4 py-8">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-auto">
        <div className="p-4 md:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl font-bold"
            aria-label="Close preview"
          >
            &times;
          </button>
          <div className="md:flex md:gap-6">
            <div className="md:flex-1 flex items-center justify-center mb-4 md:mb-0">
              <img src={card.image} alt={card.title} className="max-h-[480px] w-auto rounded border object-contain" />
            </div>
            <div className="md:flex-1">
              <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">{card.level}</span>
                {card.time && <span className="text-gray-600 text-xs">{card.time}</span>}
              </div>
              <p className="font-bold text-gray-900 text-sm mb-2">{card.description}</p>
              {card.paragraph && <p className="text-gray-700 text-sm mb-4">{card.paragraph}</p>}
              <div className="flex gap-2">
                <a href={card.link || '#'} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-blue-100 text-blue-800 px-3 py-2 rounded font-semibold text-sm">Exclusive PDF</a>
                <a href={card.link || '#'} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-gray-100 text-gray-800 px-3 py-2 rounded font-semibold text-sm">Online</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FunctionalDetail() {
  const { slug } = useParams();
  const [selectedLevel, setSelectedLevel] = useState('');
  const [previewCard, setPreviewCard] = useState(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});

  const cards = (slug && topicResourceCards[slug]) ? topicResourceCards[slug] : [];

  // derive unique levels for filter buttons
  const levels = Array.from(new Set(cards.map((c) => c.level))).filter(Boolean);

  const filtered = selectedLevel ? cards.filter((c) => c.level === selectedLevel) : cards;

  const readableTitle = (s) => {
    if (!s) return 'Functional Topic';
    return s
      .replace(/-/g, ' ')
      .replace(/&/g, '&')
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  return (
    <div className="py-12 px-4 md:px-8 lg:px-32 ">
      <div className="max-w-8xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{readableTitle(slug)}</h1>
        <p className="text-gray-600 mt-3">Browse resources for the topic. Use level filters to narrow results.</p>
      </div>

      <div className="max-w-8xl mx-auto mt-8">
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            onClick={() => setSelectedLevel('')}
            className={`px-3 py-1 rounded-full text-sm font-semibold ${selectedLevel === '' ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
            All Levels
          </button>
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1 rounded-full text-sm font-semibold ${selectedLevel === lvl ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-800'}`}>
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {filtered.map((card) => (
            <div key={card.title} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition relative overflow-hidden flex flex-col h-full">
              <div className="relative">
                <img src={card.image} alt={card.title} className="w-full h-44 object-cover rounded transition-opacity duration-150 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-black/50 bg-opacity-0 hover:bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                  <button onClick={() => setPreviewCard(card)} className="bg-white/90 text-gray-900 px-3 py-2 rounded font-semibold text-sm">Full Preview</button>
                </div>
              </div>
              <div className="mt-3 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-900 text-lg">{card.title}</h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">{card.level}</span>
                  {card.time && <span className="text-gray-600 text-xs">{card.time}</span>}
                </div>

                {/* Description area: flex-1 so it expands and pushes the buttons to the bottom */}
                <div className="mt-2 flex-1">
                  {
                    (() => {
                      const desc = card.description || card.paragraph || '';
                      const limit = 120; // characters to show before truncation
                      const expanded = !!expandedDescriptions[card.title];
                      if (!desc) return <p className="text-gray-700 text-sm">&nbsp;</p>;
                      if (desc.length <= limit) {
                        return <p className="text-gray-700 text-sm">{desc}</p>;
                      }
                      return (
                        <p className="text-gray-700 text-sm">
                          {expanded ? desc : `${desc.slice(0, limit)}... `}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedDescriptions((s) => ({ ...s, [card.title]: !s[card.title] }));
                            }}
                            className="text-blue-600 underline text-sm ml-1"
                            aria-expanded={expanded}
                          >
                            {expanded ? 'Read less' : 'Read more'}
                          </button>
                        </p>
                      );
                    })()
                  }
                </div>

                <div className="flex gap-2 mt-4">
                  <a href={card.link || '#'} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-blue-100 text-blue-800 px-3 py-2 rounded font-semibold text-sm">Exclusive PDF</a>
                  <a href={card.link || '#'} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-gray-100 text-gray-800 px-3 py-2 rounded font-semibold text-sm">Online</a>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-600 py-12">No resources found for this topic / filter.</div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 text-center">
        <Link to="/" className="text-green-700 font-semibold underline hover:text-green-900">&larr; Back to Functional Language</Link>
      </div>

      <CardPreviewModal card={previewCard} onClose={() => setPreviewCard(null)} />
    </div>
  );
}
