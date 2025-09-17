import React from 'react';

function WorksheetDetail({ worksheet, onBack }) {
  return (
    <div className="max-w-md mx-auto rounded-xl shadow-md p-6 bg-white border border-gray-200">
      <button
        onClick={onBack}
        className="mb-4 underline text-blue-600 hover:text-blue-800"
      >
        ← Back
      </button>
      <img src={worksheet.image} alt={worksheet.title} className="w-full h-40 object-cover rounded mb-4" />
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-2xl font-bold text-gray-900">{worksheet.title}</h2>
        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">{worksheet.subject}</span>
        <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-xs">{worksheet.level}</span>
      </div>
      <p className="mb-2 text-gray-700"><b>Description:</b> {worksheet.description}</p>
      {worksheet.instructions && (
        <div className="mb-3 border-l-4 p-3 rounded bg-yellow-50 border-yellow-400">
          <span className="italic text-gray-800">{worksheet.instructions}</span>
        </div>
      )}
      {worksheet.download && (
        <a
          href={worksheet.download}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Download Worksheet
        </a>
      )}
    </div>
  );
}

export default WorksheetDetail;