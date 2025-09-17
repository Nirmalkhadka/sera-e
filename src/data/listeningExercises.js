export const listeningExercises = [
  // A1 Level - Beginner
  {
    id: 'listen-a1-1',
    level: 'A1',
    title: 'Daily Greetings',
    description: 'Learn basic greetings and introductions',
    duration: '2:30',
    difficulty: 'Beginner',
    category: 'Conversations',
    audioUrl: '/audio/greetings.mp3', // Placeholder - would be actual audio files
    transcript: `
Hello! My name is Sarah. I am from London. I am 25 years old. 
I work as a teacher. I like reading books and watching movies.
Nice to meet you!
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'What is the speaker\'s name?',
        options: ['Sarah', 'Susan', 'Sandra', 'Samantha'],
        correct: 0,
        explanation: 'The speaker clearly states "My name is Sarah" at the beginning.'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'Where is Sarah from?',
        options: ['Paris', 'London', 'New York', 'Berlin'],
        correct: 1,
        explanation: 'Sarah mentions "I am from London".'
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'What is Sarah\'s job?',
        options: ['Doctor', 'Engineer', 'Teacher', 'Student'],
        correct: 2,
        explanation: 'Sarah says "I work as a teacher".'
      }
    ],
    vocabulary: [
      { word: 'greetings', definition: 'words used when meeting someone', pronunciation: '/ˈɡriːtɪŋz/' },
      { word: 'introduction', definition: 'telling someone your name and basic information', pronunciation: '/ˌɪntrəˈdʌkʃn/' },
      { word: 'teacher', definition: 'a person who teaches students', pronunciation: '/ˈtiːtʃər/' }
    ]
  },
  {
    id: 'listen-a1-2',
    level: 'A1',
    title: 'Shopping for Food',
    description: 'Basic shopping conversation at a grocery store',
    duration: '3:00',
    difficulty: 'Beginner',
    category: 'Daily Life',
    audioUrl: '/audio/shopping.mp3',
    transcript: `
Customer: Excuse me, where can I find apples?
Shop Assistant: The apples are in aisle 3, next to the bananas.
Customer: Thank you. How much are the apples?
Shop Assistant: They are $2 per kilogram.
Customer: I'll take 2 kilograms, please.
Shop Assistant: That will be $4. Anything else?
Customer: No, thank you. Here's the money.
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'Where are the apples located?',
        options: ['Aisle 1', 'Aisle 2', 'Aisle 3', 'Aisle 4'],
        correct: 2,
        explanation: 'The shop assistant says "The apples are in aisle 3".'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'How much do apples cost?',
        options: ['$1 per kg', '$2 per kg', '$3 per kg', '$4 per kg'],
        correct: 1,
        explanation: 'The price mentioned is "$2 per kilogram".'
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'How much does the customer pay in total?',
        options: ['$2', '$3', '$4', '$5'],
        correct: 2,
        explanation: 'The customer buys 2 kg at $2 per kg, so pays $4 total.'
      }
    ],
    vocabulary: [
      { word: 'aisle', definition: 'a passage between rows of shelves in a store', pronunciation: '/aɪl/' },
      { word: 'kilogram', definition: 'a unit of weight equal to 1000 grams', pronunciation: '/ˈkɪləɡræm/' },
      { word: 'customer', definition: 'a person who buys things from a shop', pronunciation: '/ˈkʌstəmər/' }
    ]
  },

  // A2 Level - Elementary
  {
    id: 'listen-a2-1',
    level: 'A2',
    title: 'Weather Forecast',
    description: 'Understanding weather reports and forecasts',
    duration: '3:30',
    difficulty: 'Elementary',
    category: 'News & Media',
    audioUrl: '/audio/weather.mp3',
    transcript: `
Good morning! Here's today's weather forecast. It's currently 15 degrees Celsius in the city center.
This morning will be cloudy with light rain expected around 10 AM. The temperature will rise to 18 degrees by noon.
This afternoon, the rain will stop and we'll see some sunshine. The maximum temperature will reach 22 degrees.
Tonight will be clear with a minimum temperature of 12 degrees. Tomorrow looks much better with sunny skies and temperatures up to 25 degrees.
Don't forget your umbrella this morning!
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'What is the current temperature?',
        options: ['12°C', '15°C', '18°C', '22°C'],
        correct: 1,
        explanation: 'The forecast states "It\'s currently 15 degrees Celsius".'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'When is rain expected?',
        options: ['Around 8 AM', 'Around 10 AM', 'Around 12 PM', 'Around 2 PM'],
        correct: 1,
        explanation: 'Light rain is expected "around 10 AM".'
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'What will tomorrow\'s weather be like?',
        options: ['Rainy', 'Cloudy', 'Sunny', 'Stormy'],
        correct: 2,
        explanation: 'Tomorrow will have "sunny skies".'
      },
      {
        id: 4,
        type: 'true-false',
        question: 'You should bring an umbrella this morning.',
        correct: true,
        explanation: 'The forecast advises "Don\'t forget your umbrella this morning!"'
      }
    ],
    vocabulary: [
      { word: 'forecast', definition: 'a prediction of future weather conditions', pronunciation: '/ˈfɔːrkæst/' },
      { word: 'celsius', definition: 'a temperature scale where water freezes at 0°', pronunciation: '/ˈselsiəs/' },
      { word: 'maximum', definition: 'the highest amount or degree', pronunciation: '/ˈmæksɪməm/' },
      { word: 'minimum', definition: 'the lowest amount or degree', pronunciation: '/ˈmɪnɪməm/' }
    ]
  },

  // B1 Level - Intermediate
  {
    id: 'listen-b1-1',
    level: 'B1',
    title: 'Job Interview',
    description: 'Professional conversation about work experience and skills',
    duration: '4:00',
    difficulty: 'Intermediate',
    category: 'Professional',
    audioUrl: '/audio/interview.mp3',
    transcript: `
Interviewer: Thank you for coming today. Could you tell me about your previous work experience?
Candidate: Certainly. I worked for three years as a marketing assistant at TechCorp. My responsibilities included managing social media accounts, creating content for our website, and assisting with promotional campaigns.
Interviewer: That sounds interesting. What would you say is your greatest strength?
Candidate: I believe my greatest strength is my ability to work well under pressure. In my previous role, I often had to meet tight deadlines, especially during product launches.
Interviewer: And what about areas you'd like to improve?
Candidate: I'd like to improve my public speaking skills. While I'm comfortable in small groups, I sometimes feel nervous when presenting to larger audiences.
Interviewer: We appreciate your honesty. Do you have any questions about the position?
Candidate: Yes, could you tell me more about the team I'd be working with?
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'How long did the candidate work at TechCorp?',
        options: ['2 years', '3 years', '4 years', '5 years'],
        correct: 1,
        explanation: 'The candidate mentions working "for three years as a marketing assistant".'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'What does the candidate consider their greatest strength?',
        options: ['Creativity', 'Leadership', 'Working under pressure', 'Communication'],
        correct: 2,
        explanation: 'The candidate states their greatest strength is "ability to work well under pressure".'
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'What skill would the candidate like to improve?',
        options: ['Writing', 'Public speaking', 'Time management', 'Computer skills'],
        correct: 1,
        explanation: 'The candidate wants to improve their "public speaking skills".'
      },
      {
        id: 4,
        type: 'open-ended',
        question: 'What question does the candidate ask at the end?',
        sampleAnswer: 'The candidate asks about the team they would be working with.',
        explanation: 'The candidate asks "could you tell me more about the team I\'d be working with?"'
      }
    ],
    vocabulary: [
      { word: 'responsibilities', definition: 'duties or tasks that someone is required to do', pronunciation: '/rɪˌspɑːnsəˈbɪlətiz/' },
      { word: 'promotional', definition: 'relating to advertising or marketing', pronunciation: '/prəˈmoʊʃənl/' },
      { word: 'campaigns', definition: 'organized series of activities to achieve a goal', pronunciation: '/kæmˈpeɪnz/' },
      { word: 'deadlines', definition: 'times by which something must be completed', pronunciation: '/ˈdedlaɪnz/' }
    ]
  },

  // B2 Level - Upper Intermediate
  {
    id: 'listen-b2-1',
    level: 'B2',
    title: 'Environmental Documentary',
    description: 'Discussion about climate change and environmental protection',
    duration: '5:00',
    difficulty: 'Upper Intermediate',
    category: 'Academic',
    audioUrl: '/audio/environment.mp3',
    transcript: `
Narrator: Climate change represents one of the most significant challenges of our time. Rising global temperatures are causing unprecedented changes to our planet's ecosystems.
Dr. Smith: The evidence is overwhelming. We're seeing more frequent extreme weather events, from devastating hurricanes to prolonged droughts. The Arctic ice is melting at an alarming rate.
Narrator: What can individuals do to make a difference?
Dr. Smith: There are several practical steps. Reducing energy consumption, using public transportation, and supporting renewable energy sources are all important. However, we also need systemic changes at the governmental and corporate levels.
Narrator: Some argue that economic growth and environmental protection are incompatible.
Dr. Smith: That's a false dichotomy. Sustainable development shows us that we can have economic prosperity while protecting our environment. Green technologies are creating new industries and jobs.
Narrator: What gives you hope for the future?
Dr. Smith: Young people today are more environmentally conscious than ever before. They're demanding action from leaders and making sustainable choices in their daily lives.
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'According to Dr. Smith, what evidence supports climate change?',
        options: [
          'Only rising temperatures',
          'Extreme weather and melting ice',
          'Economic changes',
          'Population growth'
        ],
        correct: 1,
        explanation: 'Dr. Smith mentions "extreme weather events" and "Arctic ice melting at an alarming rate".'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'What does Dr. Smith say about economic growth and environmental protection?',
        options: [
          'They are incompatible',
          'Economic growth is more important',
          'It\'s a false dichotomy',
          'Environmental protection should come first'
        ],
        correct: 2,
        explanation: 'Dr. Smith calls the incompatibility argument "a false dichotomy".'
      },
      {
        id: 3,
        type: 'open-ended',
        question: 'What gives Dr. Smith hope for the future?',
        sampleAnswer: 'Young people being more environmentally conscious and demanding action from leaders.',
        explanation: 'Dr. Smith is hopeful because young people are "more environmentally conscious" and "demanding action from leaders".'
      }
    ],
    vocabulary: [
      { word: 'unprecedented', definition: 'never done or known before', pronunciation: '/ʌnˈpresɪdentɪd/' },
      { word: 'ecosystems', definition: 'communities of living organisms and their environment', pronunciation: '/ˈiːkoʊsɪstəmz/' },
      { word: 'devastating', definition: 'highly destructive or damaging', pronunciation: '/ˈdevəsteɪtɪŋ/' },
      { word: 'dichotomy', definition: 'a division into two contrasting things', pronunciation: '/daɪˈkɑːtəmi/' },
      { word: 'sustainable', definition: 'able to be maintained without harming the environment', pronunciation: '/səˈsteɪnəbl/' }
    ]
  },

  // C1 Level - Advanced
  {
    id: 'listen-c1-1',
    level: 'C1',
    title: 'Academic Lecture: Artificial Intelligence',
    description: 'University-level discussion on AI ethics and implications',
    duration: '6:00',
    difficulty: 'Advanced',
    category: 'Academic',
    audioUrl: '/audio/ai-lecture.mp3',
    transcript: `
Professor: Today we'll examine the ethical implications of artificial intelligence in contemporary society. As AI systems become increasingly sophisticated, we must grapple with fundamental questions about autonomy, privacy, and human agency.
The proliferation of machine learning algorithms in decision-making processes raises concerns about algorithmic bias. These systems, trained on historical data, may perpetuate existing societal inequalities. For instance, facial recognition technology has demonstrated higher error rates for individuals from certain ethnic backgrounds.
Furthermore, the integration of AI in employment sectors presents a paradox. While automation can enhance productivity and reduce human error, it simultaneously threatens traditional job markets. This technological displacement necessitates a reevaluation of our educational systems and social safety nets.
The concept of explainable AI has emerged as a critical consideration. As these systems make increasingly complex decisions, the ability to understand and interpret their reasoning becomes paramount, particularly in high-stakes domains such as healthcare and criminal justice.
    `,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'What is the main concern about machine learning algorithms mentioned?',
        options: [
          'They are too expensive',
          'They may perpetuate societal inequalities',
          'They work too slowly',
          'They require too much energy'
        ],
        correct: 1,
        explanation: 'The professor states that AI systems "may perpetuate existing societal inequalities".'
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'What paradox does AI integration in employment present?',
        options: [
          'It\'s both expensive and cheap',
          'It enhances productivity but threatens jobs',
          'It\'s both simple and complex',
          'It helps and harms the environment'
        ],
        correct: 1,
        explanation: 'AI "can enhance productivity" while "simultaneously threatening traditional job markets".'
      },
      {
        id: 3,
        type: 'open-ended',
        question: 'Why is explainable AI considered critical in high-stakes domains?',
        sampleAnswer: 'Because the ability to understand and interpret AI reasoning becomes crucial when making important decisions in areas like healthcare and criminal justice.',
        explanation: 'In high-stakes domains, understanding AI decision-making processes is essential for accountability and trust.'
      }
    ],
    vocabulary: [
      { word: 'proliferation', definition: 'rapid increase in numbers', pronunciation: '/prəˌlɪfəˈreɪʃn/' },
      { word: 'algorithmic', definition: 'relating to computer algorithms', pronunciation: '/ˌælɡəˈrɪðmɪk/' },
      { word: 'perpetuate', definition: 'to make something continue indefinitely', pronunciation: '/pərˈpetʃueɪt/' },
      { word: 'paradox', definition: 'a seemingly contradictory statement that may be true', pronunciation: '/ˈpærədɑːks/' },
      { word: 'paramount', definition: 'of the highest importance', pronunciation: '/ˈpærəmaʊnt/' }
    ]
  }
];

export const listeningCategories = [
  'Conversations',
  'Daily Life',
  'News & Media',
  'Professional',
  'Academic',
  'Entertainment'
];

export const listeningLevels = [
  { level: 'A1', name: 'Beginner', color: 'green' },
  { level: 'A2', name: 'Elementary', color: 'blue' },
  { level: 'B1', name: 'Intermediate', color: 'yellow' },
  { level: 'B2', name: 'Upper Intermediate', color: 'orange' },
  { level: 'C1', name: 'Advanced', color: 'red' },
  { level: 'C2', name: 'Proficiency', color: 'purple' }
];
