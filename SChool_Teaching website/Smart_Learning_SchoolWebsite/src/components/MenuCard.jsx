import React from 'react';

const MenuCard = ({ title, pdfUrl, description }) => (
  <div className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between h-full border hover:shadow-lg transition-all duration-200">
    <div>
      <h3 className="font-semibold text-lg text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>
    </div>
    <a
      href={pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-auto px-4 py-2 bg-blue-500 text-white rounded-md font-medium text-sm hover:bg-blue-600 transition-all duration-200"
    >
      Download PDF
    </a>
  </div>
);

export default MenuCard;
