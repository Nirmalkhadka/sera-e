import React, { useState } from "react";
import MenuCard from "./MenuCard";

// Example data structure for mega menu topics
const megaMenuData = {
  Grammar: [
    {
      title: "Active vs. Passive Voice",
      pdfUrl: "/pdfs/active-passive.pdf",
      description:
        "Practice changing sentences between active and passive voice.",
    },
    {
      title: "Adverbial Clauses",
      pdfUrl: "/pdfs/adverbial-clauses.pdf",
      description: "Exercises on using adverbial clauses in context.",
    },
    {
      title: "Adverbial Phrases",
      pdfUrl: "/pdfs/adverbial-phrases.pdf",
      description: "Learn about adverbial phrases and their usage.",
    },
    {
      title: "Be Going To & Present Continuous",
      pdfUrl: "/pdfs/be-going-to-present-continuous.pdf",
      description: "Practice future forms: be going to and present continuous.",
    },
    {
      title: "Be Going To Statements",
      pdfUrl: "/pdfs/be-going-to-statements.pdf",
      description: 'Form and use statements with "be going to".',
    },
    {
      title: "Be Going To Wh Questions",
      pdfUrl: "/pdfs/be-going-to-wh-questions.pdf",
      description: 'Practice forming Wh questions with "be going to".',
    },
    {
      title: "Be Going To Yes/No Questions",
      pdfUrl: "/pdfs/be-going-to-yes-no-questions.pdf",
      description: 'Practice forming Yes/No questions with "be going to".',
    },
    {
      title: "Clauses of Manner",
      pdfUrl: "/pdfs/clauses-of-manner.pdf",
      description: "Exercises on clauses of manner.",
    },
    {
      title: "Comparatives",
      pdfUrl: "/pdfs/comparatives.pdf",
      description: "Learn and practice comparatives.",
    },
    {
      title: "Superlatives",
      pdfUrl: "/pdfs/superlatives.pdf",
      description: "Learn and practice superlatives.",
    },
    {
      title: "Future Perfect Continuous",
      pdfUrl: "/pdfs/future-perfect-continuous.pdf",
      description: "Practice the future perfect continuous tense.",
    },
    {
      title: "Future Perfect Simple",
      pdfUrl: "/pdfs/future-perfect-simple.pdf",
      description: "Practice the future perfect simple tense.",
    },
    {
      title: "Future Simple",
      pdfUrl: "/pdfs/future-simple.pdf",
      description: "Practice the future simple tense.",
    },
    {
      title: "Future Tenses",
      pdfUrl: "/pdfs/future-tenses.pdf",
      description: "Overview and practice of all future tenses.",
    },
    {
      title: "Future Time Clauses",
      pdfUrl: "/pdfs/future-time-clauses.pdf",
      description: "Practice time clauses for the future.",
    },
    {
      title: "Gerunds & Infinitives",
      pdfUrl: "/pdfs/gerunds-infinitives.pdf",
      description: "Practice using gerunds and infinitives.",
    },
    {
      title: "Have Got & Has Got",
      pdfUrl: "/pdfs/have-got-has-got.pdf",
      description: 'Practice with "have got" and "has got".',
    },
    {
      title: "I wish & If only",
      pdfUrl: "/pdfs/i-wish-if-only.pdf",
      description: 'Practice with "I wish" and "If only" structures.',
    },
    {
      title: "Imperatives",
      pdfUrl: "/pdfs/imperatives.pdf",
      description: "Practice using imperatives.",
    },
    {
      title: "Irregular Verbs",
      pdfUrl: "/pdfs/irregular-verbs.pdf",
      description: "List and practice of common irregular verbs.",
    },
    {
      title: "Past Simple Affirmative & Negative",
      pdfUrl: "/pdfs/past-simple-affirmative-negative.pdf",
      description: "Practice past simple affirmative and negative sentences.",
    },
    {
      title: "Past Simple Passive",
      pdfUrl: "/pdfs/past-simple-passive.pdf",
      description: "Practice the passive voice in the past simple.",
    },
    {
      title: "Past Simple Regular Verbs",
      pdfUrl: "/pdfs/past-simple-regular-verbs.pdf",
      description: "Practice regular verbs in the past simple.",
    },
    {
      title: "Past Simple Was and Were",
      pdfUrl: "/pdfs/past-simple-was-were.pdf",
      description: "Practice using was and were in the past simple.",
    },
    {
      title: "Past Simple Wh Questions",
      pdfUrl: "/pdfs/past-simple-wh-questions.pdf",
      description: "Practice Wh questions in the past simple.",
    },
    {
      title: "Past Simple Yes/No Questions",
      pdfUrl: "/pdfs/past-simple-yes-no-questions.pdf",
      description: "Practice Yes/No questions in the past simple.",
    },
    {
      title: "Past Simple vs. Past Continuous",
      pdfUrl: "/pdfs/past-simple-vs-past-continuous.pdf",
      description: "Compare and practice past simple and past continuous.",
    },
    {
      title: "Past Simple vs. Present Perfect",
      pdfUrl: "/pdfs/past-simple-vs-present-perfect.pdf",
      description: "Compare and practice past simple and present perfect.",
    },
    {
      title: "Past Tenses",
      pdfUrl: "/pdfs/past-tenses.pdf",
      description: "Overview and practice of all past tenses.",
    },
    {
      title: "Present Continuous",
      pdfUrl: "/pdfs/present-continuous.pdf",
      description: "Practice the present continuous tense.",
    },
    {
      title: "Present Simple Affirmative & Negative",
      pdfUrl: "/pdfs/present-simple-affirmative-negative.pdf",
      description:
        "Practice present simple affirmative and negative sentences.",
    },
    {
      title: "Present Simple Passive",
      pdfUrl: "/pdfs/present-simple-passive.pdf",
      description: "Practice the passive voice in the present simple.",
    },
    {
      title: "Present Simple vs. Present Continuous",
      pdfUrl: "/pdfs/present-simple-vs-present-continuous.pdf",
      description:
        "Compare and practice present simple and present continuous.",
    },
    {
      title: "Present Simple vs. Present Perfect",
      pdfUrl: "/pdfs/present-simple-vs-present-perfect.pdf",
      description: "Compare and practice present simple and present perfect.",
    },
    {
      title: "Present Simple Wh Questions",
      pdfUrl: "/pdfs/present-simple-wh-questions.pdf",
      description: "Practice Wh questions in the present simple.",
    },
    {
      title: "Present Simple Yes/No Questions",
      pdfUrl: "/pdfs/present-simple-yes-no-questions.pdf",
      description: "Practice Yes/No questions in the present simple.",
    },
    {
      title: "Present Tenses",
      pdfUrl: "/pdfs/present-tenses.pdf",
      description: "Overview and practice of all present tenses.",
    },
    {
      title: "Punctuation",
      pdfUrl: "/pdfs/punctuation.pdf",
      description: "Practice using punctuation marks.",
    },
    {
      title: "Question Words",
      pdfUrl: "/pdfs/question-words.pdf",
      description: "Practice using question words.",
    },
    {
      title: "Relative Clauses",
      pdfUrl: "/pdfs/relative-clauses.pdf",
      description: "Practice using relative clauses.",
    },
  ],
  "Parts of Speech": [
    {
      title: "Nouns",
      pdfUrl: "/pdfs/nouns.pdf",
      description: "Identify and use nouns correctly in sentences.",
    },
    {
      title: "Verbs",
      pdfUrl: "/pdfs/verbs.pdf",
      description: "Practice verb forms and tenses.",
    },
    // ...add more topics as needed
  ],
  "Functional Language": [
    {
      title: "Making Requests",
      pdfUrl: "/pdfs/requests.pdf",
      description: "Polite ways to make requests in English.",
    },
    // ...add more topics as needed
  ],
  Vocabulary: [
    {
      title: "Irregular Verbs",
      pdfUrl: "/pdfs/irregular-verbs.pdf",
      description: "List and practice of common irregular verbs.",
    },
    // ...add more topics as needed
  ],
  "Academic English": [
    {
      title: "Essay Writing",
      pdfUrl: "/pdfs/essay-writing.pdf",
      description: "Tips and exercises for academic essay writing.",
    },
    // ...add more topics as needed
  ],
  "Business English": [
    {
      title: "Business Emails",
      pdfUrl: "/pdfs/business-emails.pdf",
      description: "How to write professional business emails.",
    },
    // ...add more topics as needed
  ],
  Games: [
    {
      title: "Grammar Bingo",
      pdfUrl: "/pdfs/grammar-bingo.pdf",
      description: "A fun bingo game to practice grammar.",
    },
    // ...add more topics as needed
  ],
  Ideas: [
    {
      title: "Classroom Debates",
      pdfUrl: "/pdfs/debates.pdf",
      description: "Ideas for organizing classroom debates.",
    },
    // ...add more topics as needed
  ],
};

const MegaMenu = ({ activeCategory }) => {
  const topics = megaMenuData[activeCategory] || [];
  // Show all topics as cards in a grid directly
  return (
    <div
      className="fixed left-0 top-[120px] w-full max-w-full z-[1000] bg-white border-t border-gray-300 shadow-2xl py-8 px-8 animate-fade-in"
      style={{ minHeight: "320px", boxSizing: "border-box" }}
    >
      {topics.length === 0 ? (
        <div className="text-gray-500 text-center">No topics available.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {topics.map((topic, idx) => (
            <a
              key={idx}
              href={topic.pdfUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 bg-white hover:bg-blue-50 border-b border-gray-200 text-gray-800 font-medium text-base transition-all duration-150 rounded-none text-left cursor-pointer focus:outline-none focus:bg-blue-100"
              style={{
                minHeight: "44px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {topic.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default MegaMenu;
