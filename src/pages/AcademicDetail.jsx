import React from 'react';
import { useParams, Link } from 'react-router-dom';

// Academic English topics data (should match MegaMenu)
const academicTopics = [
  {
    title: 'Essay Writing',
    pdfUrl: '/pdfs/essay-writing.pdf',
    description: 'Tips and exercises for academic essay writing.',
    onlineUrl: '/online/essay-writing', // Example, update as needed
    time: '25 minutes',
    tag: 'AWL Sublist 1',
  },
  // Add more topics here as needed
];

function AcademicDetail() {
  const { slug } = useParams();
  const topic = academicTopics.find(t => t.title.replace(/\s+/g, '-').toLowerCase() === slug);

  if (!topic) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center">
        <h2 className="text-2xl font-bold mb-4 text-red-600">Topic Not Found</h2>
        <Link to="/" className="text-blue-600 underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl shadow p-6 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">{topic.tag}</span>
          <span className="text-xs text-gray-500">{topic.time}</span>
        </div>
        <h1 className="text-2xl font-bold mb-2 text-green-800">{topic.title}</h1>
        <p className="mb-4 text-gray-700">{topic.description}</p>
        <div className="flex gap-3 mt-4">
          <a href={topic.pdfUrl} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold text-sm transition">Exclusive PDF</a>
          {topic.onlineUrl && (
            <a href={topic.onlineUrl} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold text-sm transition">Online</a>
          )}
        </div>
      </div>
      <Link to="/" className="text-blue-600 underline">&larr; Back to Academic English</Link>
    </div>
  );
}

export default AcademicDetail;
