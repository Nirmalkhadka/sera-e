const writingPrompts = [
  // A1 Level - Beginner
  {
    id: 'a1-1',
    level: 'A1',
    type: 'Personal Description',
    title: 'Introduce Yourself',
    prompt: 'Write about yourself. Include your name, age, family, hobbies, and favorite things.',
    wordCount: { min: 50, max: 100 },
    timeLimit: 15, // minutes
    difficulty: 'Beginner',
    tips: [
      'Use simple present tense (I am, I have, I like)',
      'Start with "My name is..." or "I am..."',
      'Write short, simple sentences',
      'Use basic vocabulary you know well'
    ],
    keyVocabulary: ['name', 'age', 'family', 'hobby', 'favorite', 'like', 'have', 'live'],
    sampleSentences: [
      'My name is Maria.',
      'I am 15 years old.',
      'I have one brother and one sister.',
      'I like playing football.',
      'My favorite color is blue.'
    ],
    rubric: {
      grammar: 'Use simple present tense correctly',
      vocabulary: 'Use basic personal vocabulary',
      content: 'Include name, age, family, and hobbies',
      organization: 'Write in logical order'
    }
  },
  {
    id: 'a1-2',
    level: 'A1',
    type: 'Descriptive',
    title: 'My Daily Routine',
    prompt: 'Describe what you do every day from morning to evening.',
    wordCount: { min: 60, max: 120 },
    timeLimit: 20,
    difficulty: 'Beginner',
    tips: [
      'Use time expressions (in the morning, at night)',
      'Use present simple for daily activities',
      'Write activities in chronological order',
      'Use connecting words like "then", "after", "next"'
    ],
    keyVocabulary: ['wake up', 'breakfast', 'school', 'lunch', 'homework', 'dinner', 'sleep'],
    sampleSentences: [
      'I wake up at 7 o\'clock.',
      'I eat breakfast with my family.',
      'I go to school by bus.',
      'In the evening, I do my homework.'
    ],
    rubric: {
      grammar: 'Use present simple tense correctly',
      vocabulary: 'Use daily routine vocabulary',
      content: 'Describe activities from morning to evening',
      organization: 'Present activities in time order'
    }
  },

  // A2 Level - Elementary
  {
    id: 'a2-1',
    level: 'A2',
    type: 'Narrative',
    title: 'My Best Holiday',
    prompt: 'Write about the best holiday or trip you have ever had. Describe where you went, what you did, and why it was special.',
    wordCount: { min: 100, max: 150 },
    timeLimit: 25,
    difficulty: 'Elementary',
    tips: [
      'Use past tense to describe what happened',
      'Include details about place, activities, and feelings',
      'Use descriptive adjectives (beautiful, exciting, fun)',
      'Organize your writing with beginning, middle, and end'
    ],
    keyVocabulary: ['holiday', 'trip', 'visited', 'beautiful', 'exciting', 'enjoyed', 'memorable'],
    sampleSentences: [
      'Last summer, I went to the beach with my family.',
      'The weather was beautiful and sunny.',
      'We swam in the ocean and built sandcastles.',
      'It was the best holiday ever!'
    ],
    rubric: {
      grammar: 'Use past tense correctly',
      vocabulary: 'Use travel and emotion vocabulary',
      content: 'Describe place, activities, and feelings',
      organization: 'Clear beginning, middle, and end'
    }
  },
  {
    id: 'a2-2',
    level: 'A2',
    type: 'Opinion',
    title: 'My Favorite Season',
    prompt: 'Write about your favorite season. Explain why you like it and what activities you enjoy during this time.',
    wordCount: { min: 120, max: 180 },
    timeLimit: 30,
    difficulty: 'Elementary',
    tips: [
      'State your opinion clearly in the first sentence',
      'Give reasons for your preference',
      'Use comparative adjectives (warmer, cooler, better)',
      'Include specific examples and activities'
    ],
    keyVocabulary: ['season', 'weather', 'activities', 'prefer', 'because', 'enjoy', 'outdoor'],
    sampleSentences: [
      'My favorite season is spring because everything is fresh and green.',
      'I prefer summer to winter because it\'s warmer.',
      'During autumn, I enjoy walking in the park.',
      'The weather is perfect for outdoor activities.'
    ],
    rubric: {
      grammar: 'Use present tense and comparatives',
      vocabulary: 'Use season and weather vocabulary',
      content: 'Clear opinion with supporting reasons',
      organization: 'Logical flow of ideas'
    }
  },

  // B1 Level - Intermediate
  {
    id: 'b1-1',
    level: 'B1',
    type: 'Argumentative',
    title: 'Technology in Education',
    prompt: 'Do you think technology helps or hurts students\' learning? Write your opinion with reasons and examples.',
    wordCount: { min: 150, max: 250 },
    timeLimit: 35,
    difficulty: 'Intermediate',
    tips: [
      'Present a clear thesis statement',
      'Support your argument with specific examples',
      'Consider counterarguments',
      'Use linking words (however, furthermore, in addition)',
      'Conclude by restating your main point'
    ],
    keyVocabulary: ['technology', 'education', 'advantage', 'disadvantage', 'research', 'efficient'],
    sampleSentences: [
      'In my opinion, technology significantly improves education.',
      'For example, online resources provide access to unlimited information.',
      'However, some argue that technology can be distracting.',
      'Despite these concerns, the benefits outweigh the drawbacks.'
    ],
    rubric: {
      grammar: 'Use complex sentences and varied tenses',
      vocabulary: 'Use academic and technology vocabulary',
      content: 'Clear argument with supporting evidence',
      organization: 'Introduction, body paragraphs, conclusion'
    }
  },
  {
    id: 'b1-2',
    level: 'B1',
    type: 'Descriptive',
    title: 'A Person Who Inspires You',
    prompt: 'Write about someone who inspires you. Describe their qualities and explain how they have influenced your life.',
    wordCount: { min: 180, max: 280 },
    timeLimit: 40,
    difficulty: 'Intermediate',
    tips: [
      'Choose someone you can describe in detail',
      'Focus on specific qualities and characteristics',
      'Explain the impact they have had on you',
      'Use a variety of descriptive adjectives',
      'Include specific examples or stories'
    ],
    keyVocabulary: ['inspire', 'influence', 'qualities', 'characteristics', 'admire', 'role model'],
    sampleSentences: [
      'The person who inspires me most is my grandmother.',
      'She possesses remarkable strength and wisdom.',
      'Her determination has taught me never to give up.',
      'Through her example, I have learned the value of perseverance.'
    ],
    rubric: {
      grammar: 'Use present perfect and complex structures',
      vocabulary: 'Use descriptive and emotional vocabulary',
      content: 'Detailed description with personal connection',
      organization: 'Coherent paragraphs with smooth transitions'
    }
  },

  // B2 Level - Upper Intermediate
  {
    id: 'b2-1',
    level: 'B2',
    type: 'Analytical',
    title: 'Social Media Impact',
    prompt: 'Analyze the impact of social media on modern society. Discuss both positive and negative effects with specific examples.',
    wordCount: { min: 250, max: 350 },
    timeLimit: 45,
    difficulty: 'Upper Intermediate',
    tips: [
      'Present a balanced analysis of both sides',
      'Use sophisticated vocabulary and sentence structures',
      'Include statistical information or studies if known',
      'Use advanced linking expressions',
      'Maintain an objective, analytical tone'
    ],
    keyVocabulary: ['impact', 'society', 'phenomenon', 'connectivity', 'isolation', 'influence'],
    sampleSentences: [
      'Social media has fundamentally transformed how we communicate.',
      'While it has enhanced global connectivity, it has also contributed to social isolation.',
      'Research indicates that excessive social media use can lead to anxiety.',
      'Nevertheless, these platforms have revolutionized business and education.'
    ],
    rubric: {
      grammar: 'Use advanced grammar structures accurately',
      vocabulary: 'Use sophisticated and precise vocabulary',
      content: 'Balanced analysis with concrete examples',
      organization: 'Clear structure with effective transitions'
    }
  },

  // C1 Level - Advanced
  {
    id: 'c1-1',
    level: 'C1',
    type: 'Academic',
    title: 'Climate Change Solutions',
    prompt: 'Write an academic essay discussing potential solutions to climate change. Evaluate the effectiveness of different approaches.',
    wordCount: { min: 300, max: 450 },
    timeLimit: 60,
    difficulty: 'Advanced',
    tips: [
      'Use formal academic language and tone',
      'Present multiple solutions with critical evaluation',
      'Include complex sentence structures',
      'Use advanced vocabulary and collocations',
      'Maintain objectivity and cite logical reasoning'
    ],
    keyVocabulary: ['mitigation', 'sustainability', 'renewable', 'implementation', 'feasibility'],
    sampleSentences: [
      'The implementation of renewable energy systems represents a crucial step.',
      'While technological solutions show promise, behavioral changes are equally important.',
      'The feasibility of large-scale carbon capture remains questionable.',
      'A multifaceted approach combining policy and innovation is essential.'
    ],
    rubric: {
      grammar: 'Use complex grammar with precision',
      vocabulary: 'Use advanced academic vocabulary',
      content: 'Sophisticated analysis and evaluation',
      organization: 'Academic essay structure with clear argumentation'
    }
  },

  // C2 Level - Proficiency
  {
    id: 'c2-1',
    level: 'C2',
    type: 'Creative',
    title: 'Philosophical Reflection',
    prompt: 'Write a philosophical reflection on the nature of human progress. Consider whether technological advancement necessarily leads to human flourishing.',
    wordCount: { min: 400, max: 600 },
    timeLimit: 75,
    difficulty: 'Proficiency',
    tips: [
      'Demonstrate sophisticated thinking and analysis',
      'Use nuanced language and complex ideas',
      'Show awareness of different philosophical perspectives',
      'Employ rhetorical devices effectively',
      'Maintain intellectual rigor throughout'
    ],
    keyVocabulary: ['paradigm', 'existential', 'dichotomy', 'intrinsic', 'transcendent'],
    sampleSentences: [
      'The paradigm of perpetual progress has become deeply embedded in our collective consciousness.',
      'This raises fundamental questions about the intrinsic value of technological advancement.',
      'The dichotomy between material progress and spiritual fulfillment remains unresolved.',
      'Perhaps true human flourishing transcends mere technological capability.'
    ],
    rubric: {
      grammar: 'Flawless use of complex grammatical structures',
      vocabulary: 'Sophisticated and precise vocabulary usage',
      content: 'Deep philosophical insight and original thinking',
      organization: 'Elegant structure with seamless flow of ideas'
    }
  }
];

export default writingPrompts;
