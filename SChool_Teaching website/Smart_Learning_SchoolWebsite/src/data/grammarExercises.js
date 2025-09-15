const grammarExercises = [
  // A1 Level - Present Simple
  {
    id: 'a1-present-simple-1',
    level: 'A1',
    category: 'Present Tenses',
    title: 'Present Simple - Basic Forms',
    difficulty: 'Beginner',
    type: 'fill-in-the-blank',
    timeLimit: 10,
    description: 'Complete the sentences with the correct form of the verb in present simple.',
    explanation: 'Present Simple is used for habits, facts, and routines. Use the base form of the verb, add -s/-es for he/she/it.',
    exercises: [
      {
        id: 1,
        question: 'I _____ (work) in a hospital.',
        options: ['work', 'works', 'working', 'worked'],
        correct: 'work',
        explanation: 'Use the base form "work" with "I".',
        hint: 'With I, you, we, they - use the base form of the verb.'
      },
      {
        id: 2,
        question: 'She _____ (live) in London.',
        options: ['live', 'lives', 'living', 'lived'],
        correct: 'lives',
        explanation: 'Add -s to the verb with "she" (third person singular).',
        hint: 'With he, she, it - add -s or -es to the verb.'
      },
      {
        id: 3,
        question: 'They _____ (study) English every day.',
        options: ['study', 'studies', 'studying', 'studied'],
        correct: 'study',
        explanation: 'Use the base form "study" with "they".',
        hint: 'With they - use the base form of the verb.'
      },
      {
        id: 4,
        question: 'He _____ (watch) TV in the evening.',
        options: ['watch', 'watches', 'watching', 'watched'],
        correct: 'watches',
        explanation: 'Add -es to verbs ending in -ch with "he".',
        hint: 'Verbs ending in -ch, -sh, -s, -x, -o add -es with he/she/it.'
      },
      {
        id: 5,
        question: 'We _____ (play) football on Sundays.',
        options: ['play', 'plays', 'playing', 'played'],
        correct: 'play',
        explanation: 'Use the base form "play" with "we".',
        hint: 'With we - use the base form of the verb.'
      }
    ],
    grammar_rules: [
      'I/You/We/They + base form of verb',
      'He/She/It + verb + s/es',
      'Add -es to verbs ending in -ch, -sh, -s, -x, -o',
      'Change -y to -ies (study → studies)'
    ]
  },

  // A1 Level - Present Simple Negative
  {
    id: 'a1-present-simple-negative',
    level: 'A1',
    category: 'Present Tenses',
    title: 'Present Simple - Negative Forms',
    difficulty: 'Beginner',
    type: 'multiple-choice',
    timeLimit: 8,
    description: 'Choose the correct negative form in present simple.',
    explanation: 'For negatives: I/You/We/They + don\'t + base verb. He/She/It + doesn\'t + base verb.',
    exercises: [
      {
        id: 1,
        question: 'I _____ coffee.',
        options: ['don\'t like', 'doesn\'t like', 'not like', 'don\'t likes'],
        correct: 'don\'t like',
        explanation: 'Use "don\'t" with "I" + base form of verb.',
        hint: 'I, you, we, they use "don\'t" + base verb.'
      },
      {
        id: 2,
        question: 'She _____ in the morning.',
        options: ['don\'t run', 'doesn\'t run', 'not runs', 'doesn\'t runs'],
        correct: 'doesn\'t run',
        explanation: 'Use "doesn\'t" with "she" + base form of verb.',
        hint: 'He, she, it use "doesn\'t" + base verb.'
      },
      {
        id: 3,
        question: 'They _____ meat.',
        options: ['don\'t eat', 'doesn\'t eat', 'not eat', 'don\'t eats'],
        correct: 'don\'t eat',
        explanation: 'Use "don\'t" with "they" + base form of verb.',
        hint: 'They use "don\'t" + base verb.'
      },
      {
        id: 4,
        question: 'He _____ English.',
        options: ['don\'t speak', 'doesn\'t speak', 'not speak', 'doesn\'t speaks'],
        correct: 'doesn\'t speak',
        explanation: 'Use "doesn\'t" with "he" + base form of verb.',
        hint: 'He uses "doesn\'t" + base verb.'
      },
      {
        id: 5,
        question: 'We _____ TV.',
        options: ['don\'t watch', 'doesn\'t watch', 'not watch', 'don\'t watches'],
        correct: 'don\'t watch',
        explanation: 'Use "don\'t" with "we" + base form of verb.',
        hint: 'We use "don\'t" + base verb.'
      }
    ],
    grammar_rules: [
      'I/You/We/They + don\'t + base verb',
      'He/She/It + doesn\'t + base verb',
      'Always use base form after don\'t/doesn\'t',
      'Don\'t add -s to the main verb in negatives'
    ]
  },

  // A2 Level - Present Continuous
  {
    id: 'a2-present-continuous',
    level: 'A2',
    category: 'Present Tenses',
    title: 'Present Continuous - Actions Happening Now',
    difficulty: 'Elementary',
    type: 'drag-and-drop',
    timeLimit: 12,
    description: 'Form present continuous sentences by arranging the words correctly.',
    explanation: 'Present Continuous: am/is/are + verb + ing. Used for actions happening now or temporary situations.',
    exercises: [
      {
        id: 1,
        question: 'She / reading / is / a book',
        words: ['She', 'is', 'reading', 'a', 'book'],
        correct: ['She', 'is', 'reading', 'a', 'book'],
        explanation: 'Subject + is + verb-ing + object',
        hint: 'Start with the subject, then the auxiliary verb "is".'
      },
      {
        id: 2,
        question: 'They / playing / are / football',
        words: ['They', 'are', 'playing', 'football'],
        correct: ['They', 'are', 'playing', 'football'],
        explanation: 'Subject + are + verb-ing + object',
        hint: 'Use "are" with "they".'
      },
      {
        id: 3,
        question: 'I / working / am / now',
        words: ['I', 'am', 'working', 'now'],
        correct: ['I', 'am', 'working', 'now'],
        explanation: 'Subject + am + verb-ing + time expression',
        hint: 'Use "am" with "I".'
      },
      {
        id: 4,
        question: 'He / not / is / sleeping',
        words: ['He', 'is', 'not', 'sleeping'],
        correct: ['He', 'is', 'not', 'sleeping'],
        explanation: 'Subject + is + not + verb-ing',
        hint: 'Put "not" after the auxiliary verb.'
      },
      {
        id: 5,
        question: 'We / studying / are / English',
        words: ['We', 'are', 'studying', 'English'],
        correct: ['We', 'are', 'studying', 'English'],
        explanation: 'Subject + are + verb-ing + object',
        hint: 'Use "are" with "we".'
      }
    ],
    grammar_rules: [
      'am/is/are + verb + ing',
      'I am, He/She/It is, You/We/They are',
      'For negatives: am/is/are + not + verb-ing',
      'Used for actions happening now or temporary situations'
    ]
  },

  // B1 Level - Present Perfect
  {
    id: 'b1-present-perfect',
    level: 'B1',
    category: 'Present Tenses',
    title: 'Present Perfect - Experience and Results',
    difficulty: 'Intermediate',
    type: 'transformation',
    timeLimit: 15,
    description: 'Transform the sentences into present perfect tense.',
    explanation: 'Present Perfect: have/has + past participle. Used for experiences, completed actions with present relevance.',
    exercises: [
      {
        id: 1,
        question: 'I visit Paris. (Transform to present perfect)',
        original: 'I visit Paris.',
        correct: 'I have visited Paris.',
        explanation: 'Use "have" + past participle "visited" for experience.',
        hint: 'I + have + past participle'
      },
      {
        id: 2,
        question: 'She finishes her homework. (Transform to present perfect)',
        original: 'She finishes her homework.',
        correct: 'She has finished her homework.',
        explanation: 'Use "has" + past participle "finished" for completed action.',
        hint: 'She + has + past participle'
      },
      {
        id: 3,
        question: 'They see this movie. (Transform to present perfect)',
        original: 'They see this movie.',
        correct: 'They have seen this movie.',
        explanation: 'Use "have" + past participle "seen" for experience.',
        hint: 'They + have + past participle'
      },
      {
        id: 4,
        question: 'He writes a letter. (Transform to present perfect)',
        original: 'He writes a letter.',
        correct: 'He has written a letter.',
        explanation: 'Use "has" + past participle "written" for completed action.',
        hint: 'He + has + past participle'
      },
      {
        id: 5,
        question: 'We learn English. (Transform to present perfect)',
        original: 'We learn English.',
        correct: 'We have learned English.',
        explanation: 'Use "have" + past participle "learned" for experience.',
        hint: 'We + have + past participle'
      }
    ],
    grammar_rules: [
      'have/has + past participle',
      'I/You/We/They have, He/She/It has',
      'Used for experiences and completed actions with present relevance',
      'Often used with time expressions: ever, never, just, already, yet'
    ]
  },

  // B2 Level - Conditionals
  {
    id: 'b2-conditionals-first',
    level: 'B2',
    category: 'Conditionals',
    title: 'First Conditional - Real Future Possibilities',
    difficulty: 'Upper-Intermediate',
    type: 'completion',
    timeLimit: 18,
    description: 'Complete the first conditional sentences with the correct verb forms.',
    explanation: 'First Conditional: If + present simple, will + base verb. Used for real future possibilities.',
    exercises: [
      {
        id: 1,
        question: 'If it _____ (rain) tomorrow, I _____ (stay) at home.',
        blanks: ['rains', 'will stay'],
        explanation: 'If + present simple (rains), will + base verb (stay)',
        hint: 'Use present simple after "if", will + base verb in the main clause.'
      },
      {
        id: 2,
        question: 'She _____ (pass) the exam if she _____ (study) hard.',
        blanks: ['will pass', 'studies'],
        explanation: 'Will + base verb (pass) if + present simple (studies)',
        hint: 'The main clause can come first, then if + present simple.'
      },
      {
        id: 3,
        question: 'If you _____ (not hurry), you _____ (miss) the bus.',
        blanks: ['don\'t hurry', 'will miss'],
        explanation: 'If + negative present simple, will + base verb',
        hint: 'Use don\'t + base verb after "if".'
      },
      {
        id: 4,
        question: 'We _____ (go) to the beach if the weather _____ (be) nice.',
        blanks: ['will go', 'is'],
        explanation: 'Will + base verb if + present simple (is)',
        hint: 'Use "is" (not "will be") after "if".'
      },
      {
        id: 5,
        question: 'If he _____ (call) me, I _____ (answer) the phone.',
        blanks: ['calls', 'will answer'],
        explanation: 'If + present simple (calls), will + base verb (answer)',
        hint: 'Add -s to the verb after "if" with "he".'
      }
    ],
    grammar_rules: [
      'If + present simple, will + base verb',
      'Used for real future possibilities',
      'The if-clause can come first or second',
      'Use comma when if-clause comes first'
    ]
  },

  // C1 Level - Advanced Grammar
  {
    id: 'c1-subjunctive',
    level: 'C1',
    category: 'Advanced Structures',
    title: 'Subjunctive Mood - Formal Expressions',
    difficulty: 'Advanced',
    type: 'error-correction',
    timeLimit: 20,
    description: 'Identify and correct errors in subjunctive constructions.',
    explanation: 'Subjunctive uses base form of verb in formal expressions: It\'s important that he be here.',
    exercises: [
      {
        id: 1,
        question: 'It\'s essential that she is here on time.',
        error: 'is',
        correct: 'be',
        full_correct: 'It\'s essential that she be here on time.',
        explanation: 'Use base form "be" after "It\'s essential that"',
        hint: 'After expressions like "It\'s essential that", use the base form of the verb.'
      },
      {
        id: 2,
        question: 'I suggest that he studies harder.',
        error: 'studies',
        correct: 'study',
        full_correct: 'I suggest that he study harder.',
        explanation: 'Use base form "study" after "suggest that"',
        hint: 'After "suggest that", use the base form of the verb.'
      },
      {
        id: 3,
        question: 'It\'s crucial that they arrives early.',
        error: 'arrives',
        correct: 'arrive',
        full_correct: 'It\'s crucial that they arrive early.',
        explanation: 'Use base form "arrive" after "It\'s crucial that"',
        hint: 'Don\'t add -s to the verb in subjunctive mood.'
      },
      {
        id: 4,
        question: 'The teacher demands that every student brings their book.',
        error: 'brings',
        correct: 'bring',
        full_correct: 'The teacher demands that every student bring their book.',
        explanation: 'Use base form "bring" after "demands that"',
        hint: 'After "demand that", use the base form of the verb.'
      },
      {
        id: 5,
        question: 'It\'s imperative that he understands the rules.',
        error: 'understands',
        correct: 'understand',
        full_correct: 'It\'s imperative that he understand the rules.',
        explanation: 'Use base form "understand" after "It\'s imperative that"',
        hint: 'Subjunctive mood requires the base form of the verb.'
      }
    ],
    grammar_rules: [
      'Use base form of verb after: suggest, demand, require, insist',
      'Use base form after: It\'s essential/crucial/important that...',
      'No -s ending even with he/she/it',
      'Formal and academic writing style'
    ]
  }
];

export default grammarExercises;
