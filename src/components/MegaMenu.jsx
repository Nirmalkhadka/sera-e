import React, { useState } from "react";
import { Link } from 'react-router-dom';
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
    { title: "Agreeing & Disagreeing", description: "How to agree and disagree politely in English." },
    { title: "Air Travel", description: "Useful phrases and vocabulary for air travel." },
    { title: "Asking for Permission", description: "How to ask for and give permission." },
    { title: "At the Dentist's", description: "Common language used at the dentist's office." },
    { title: "At the Doctor's", description: "Useful phrases for visiting the doctor." },
    { title: "Being Polite", description: "Polite expressions and manners in English." },
    { title: "Classroom Language", description: "Essential language for classroom situations." },
    { title: "Complaining & Apologizing", description: "How to complain and apologize appropriately." },
    { title: "Complimenting", description: "Giving and receiving compliments." },
    { title: "Critical Thinking & Problem Solving", description: "Language for discussing problems and solutions." },
    { title: "Dealing with Problems", description: "Phrases for handling difficult situations." },
    { title: "Describing Character & Personality", description: "How to describe people's character and personality." },
    { title: "Describing People's Appearance", description: "Useful language for describing appearance." },
    { title: "Describing Places", description: "How to describe places and locations." },
    { title: "Describing Things", description: "Phrases for describing objects and things." },
    { title: "Emailing", description: "Language for writing and responding to emails." },
    { title: "Etiquette and Manners", description: "Discussing etiquette and good manners." },
    { title: "Expressing Preferences", description: "How to express likes, dislikes, and preferences." },
    { title: "Getting Around", description: "Phrases for navigating and getting around town." },
    { title: "Getting to Know You", description: "Questions and phrases for meeting new people." },
    { title: "Giving Advice", description: "How to give and ask for advice." },
    { title: "Giving Directions", description: "Phrases for asking and giving directions." },
    { title: "Giving Opinions", description: "How to express and ask for opinions." },
    { title: "Giving Personal Information", description: "How to give and ask for personal information." },
    { title: "Greetings & Introductions", description: "Common greetings and ways to introduce yourself." },
    { title: "Holidays", description: "Talking about holidays and celebrations." },
    { title: "Indirect Questions", description: "How to use indirect questions politely." },
    { title: "Likes and Dislikes", description: "Expressing what you like and dislike." },
    { title: "Making Arrangements", description: "How to make plans and arrangements." },
    { title: "Making Decisions", description: "Language for making and discussing decisions." },
    { title: "Making Excuses", description: "How to make and respond to excuses." },
    { title: "Making Invitations", description: "Inviting people and responding to invitations." },
    { title: "Making Offers & Promises", description: "How to make offers and promises." },
    { title: "Making Requests", description: "Polite ways to make requests in English." },
    { title: "Making Suggestions", description: "How to make and respond to suggestions." },
    { title: "Online Communication", description: "Language for communicating online." },
    { title: "Ordering Food & Drink", description: "Phrases for ordering in restaurants and cafes." },
    { title: "Shopping", description: "Useful language for shopping situations." },
    { title: "Similes & Metaphors", description: "Using similes and metaphors in English." },
    { title: "Small Talk", description: "How to make small talk in English." },
    { title: "Social Media", description: "Language for using social media platforms." },
    { title: "Telephoning", description: "Phrases for making and receiving phone calls." },
    { title: "Times and Dates", description: "Talking about time and dates." },
    { title: "Travel", description: "Useful language for travel situations." },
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

const MegaMenu = ({ activeCategory, onClose }) => {
  const topics = megaMenuData[activeCategory] || [];
  // Show all topics as cards in a grid directly
  return (
    <div
      className="fixed left-0 top-[120px] w-full max-w-full z-[1000] bg-white border-t border-gray-300 shadow-2xl py-8 px-32 animate-fade-in"
      style={{ minHeight: "320px", boxSizing: "border-box" }}
    >
      {topics.length === 0 ? (
        <div className="text-gray-500 text-center">No topics available.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {topics.map((topic, idx) => {
            // If Academic English, use Link to detail page
            if (activeCategory === 'Academic English') {
              return (
                <Link
                  key={idx}
                  to={`/academic/${encodeURIComponent(topic.title.replace(/\s+/g, '-').toLowerCase())}`}
                  onClick={onClose}
                  className="block px-4 py-3 bg-white hover:bg-blue-50 border-b border-gray-200 text-gray-800 font-medium text-base transition-all duration-150 rounded-none text-left cursor-pointer focus:outline-none focus:bg-blue-100"
                  style={{
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {topic.title}
                </Link>
              );
            } else if (activeCategory === 'Functional Language') {
              return (
                <Link
                  key={idx}
                  to={`/functional-language/${encodeURIComponent(topic.title.replace(/\s+/g, '-').toLowerCase())}`}
                  onClick={onClose}
                  className="block px-4 py-3 bg-white hover:bg-green-50 border-b border-gray-200 text-gray-800 font-medium text-base transition-all duration-150 rounded-none text-left cursor-pointer focus:outline-none focus:bg-green-100"
                  style={{
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {topic.title}
                </Link>
              );
            } else {
              return (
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
              );
            }
          })}
        </div>
      )}
    </div>
  );
};

export default MegaMenu;
