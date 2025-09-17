const readingMaterials = [
  // A1 Level
  {
    id: 'a1-1',
    level: 'A1',
    title: 'My Family',
    image: '/images/family.jpg',
    text: `My name is Anna. I have a small family. My father is a doctor and my mother is a teacher. I have one brother. We live in a house in the city. We like to watch movies together on weekends.`,
    glossary: [
      { word: 'doctor', meaning: 'A person who treats sick people' },
      { word: 'teacher', meaning: 'A person who teaches students' },
      { word: 'city', meaning: 'A large town' }
    ],
    questions: [
      {
        q: 'How many brothers does Anna have?',
        options: ['One', 'Two', 'None'],
        answer: 'One'
      },
      {
        q: 'What is Anna\'s mother\'s job?',
        options: ['Doctor', 'Teacher', 'Nurse'],
        answer: 'Teacher'
      },
      {
        q: 'Where does Anna\'s family live?',
        options: ['In a village', 'In a city', 'Near the beach'],
        answer: 'In a city'
      }
    ]
  },
  {
    id: 'a1-2',
    level: 'A1',
    title: 'My School Day',
    image: '/images/school.jpg',
    text: `I go to school from Monday to Friday. My favorite subject is English. At school, I play with my friends during break time. After school, I do my homework and help my mother at home.`,
    glossary: [
      { word: 'subject', meaning: 'A course of study in school' },
      { word: 'break time', meaning: 'A short period to rest at school' },
      { word: 'homework', meaning: 'School work done at home' }
    ],
    questions: [
      {
        q: 'How many days does the writer go to school?',
        options: ['Five', 'Six', 'Seven'],
        answer: 'Five'
      },
      {
        q: 'What is the writer\'s favorite subject?',
        options: ['Math', 'English', 'Science'],
        answer: 'English'
      },
      {
        q: 'What does the writer do after school?',
        options: ['Plays games', 'Does homework', 'Watches TV'],
        answer: 'Does homework'
      }
    ]
  },
  {
    id: 'a1-3',
    level: 'A1',
    title: 'My Pet Dog',
    image: '/images/dog.jpg',
    text: `I have a pet dog named Max. He is brown and white. Max is very friendly and loves to play. Every morning, I give him food and water. We go to the park together on Sundays.`,
    glossary: [
      { word: 'pet', meaning: 'An animal that lives with people' },
      { word: 'friendly', meaning: 'Kind and nice to others' },
      { word: 'park', meaning: 'A place with grass and trees for playing' }
    ],
    questions: [
      {
        q: 'What is the dog\'s name?',
        options: ['Max', 'Rex', 'Buddy'],
        answer: 'Max'
      },
      {
        q: 'What colors is Max?',
        options: ['Black and white', 'Brown and white', 'All brown'],
        answer: 'Brown and white'
      },
      {
        q: 'When do they go to the park?',
        options: ['Every day', 'On Sundays', 'Never'],
        answer: 'On Sundays'
      }
    ]
  },
  {
    id: 'a1-4',
    level: 'A1',
    title: 'Shopping for Food',
    image: '/images/shopping.jpg',
    text: `Today I went shopping with my mom. We bought apples, bread, and milk. The apples were red and sweet. We also bought some cheese and eggs. Shopping took one hour.`,
    glossary: [
      { word: 'shopping', meaning: 'Buying things from stores' },
      { word: 'sweet', meaning: 'Having a nice taste like sugar' },
      { word: 'cheese', meaning: 'A food made from milk' }
    ],
    questions: [
      {
        q: 'Who went shopping?',
        options: ['The writer alone', 'The writer and mom', 'Only mom'],
        answer: 'The writer and mom'
      },
      {
        q: 'What color were the apples?',
        options: ['Green', 'Red', 'Yellow'],
        answer: 'Red'
      },
      {
        q: 'How long did shopping take?',
        options: ['One hour', 'Two hours', 'Thirty minutes'],
        answer: 'One hour'
      }
    ]
  },

  // A2 Level
  {
    id: 'a2-1',
    level: 'A2',
    title: 'The Meaning of Rainbows',
    image: '/images/rainbow.jpg',
    text: `Rainbows are beautiful and colorful. They appear after rain when the sun shines. In many cultures, rainbows mean hope and happiness. Some people believe there is a pot of gold at the end of a rainbow.`,
    glossary: [
      { word: 'rainbows', meaning: 'A curved line of different colors seen in the sky after rain' },
      { word: 'cultures', meaning: 'The ideas and customs of a group of people' },
      { word: 'hope', meaning: 'A feeling of expectation and desire' },
      { word: 'happiness', meaning: 'The state of being happy' }
    ],
    questions: [
      {
        q: 'When do rainbows appear?',
        options: ['After snow', 'After rain', 'At night'],
        answer: 'After rain'
      },
      {
        q: 'What do rainbows mean in many cultures?',
        options: ['Sadness', 'Hope and happiness', 'Anger'],
        answer: 'Hope and happiness'
      },
      {
        q: 'What do some people believe is at the end of a rainbow?',
        options: ['A tree', 'A pot of gold', 'A river'],
        answer: 'A pot of gold'
      }
    ]
  },
  {
    id: 'a2-2',
    level: 'A2',
    title: 'Should Kids Help with Housework?',
    image: '/images/housework.jpg',
    text: `Many parents think children should help with housework. Doing chores teaches responsibility and teamwork. Kids can help by making their beds, washing dishes, or cleaning their rooms.`,
    glossary: [
      { word: 'chores', meaning: 'Small jobs or tasks at home' },
      { word: 'responsibility', meaning: 'Being trusted to do things on your own' },
      { word: 'teamwork', meaning: 'Working together as a group' },
      { word: 'housework', meaning: 'Cleaning and other work done in the house' }
    ],
    questions: [
      {
        q: 'What does doing chores teach?',
        options: ['Responsibility', 'Laziness', 'Nothing'],
        answer: 'Responsibility'
      },
      {
        q: 'How can kids help at home?',
        options: ['By sleeping', 'By making their beds', 'By playing'],
        answer: 'By making their beds'
      },
      {
        q: 'Who thinks children should help with housework?',
        options: ['Teachers', 'Parents', 'Friends'],
        answer: 'Parents'
      }
    ]
  },
  {
    id: 'a2-3',
    level: 'A2',
    title: 'The Benefits of Reading',
    image: '/images/reading.jpg',
    text: `Reading books is very good for your mind. It helps you learn new words and ideas. When you read, you can travel to different places in your imagination. Reading also helps you sleep better at night.`,
    glossary: [
      { word: 'benefits', meaning: 'Good things that help you' },
      { word: 'imagination', meaning: 'The ability to think of new ideas' },
      { word: 'mind', meaning: 'The part of you that thinks' }
    ],
    questions: [
      {
        q: 'What does reading help you learn?',
        options: ['New words', 'How to cook', 'How to drive'],
        answer: 'New words'
      },
      {
        q: 'Where can you travel when reading?',
        options: ['In your imagination', 'To real places', 'Nowhere'],
        answer: 'In your imagination'
      },
      {
        q: 'How does reading help at night?',
        options: ['It makes you hungry', 'It helps you sleep better', 'It keeps you awake'],
        answer: 'It helps you sleep better'
      }
    ]
  },
  {
    id: 'a2-4',
    level: 'A2',
    title: 'Healthy Eating Habits',
    image: '/images/healthy-food.jpg',
    text: `Eating healthy food is important for your body. You should eat fruits and vegetables every day. Drinking water is better than drinking soda. Try to eat less sugar and more protein like fish and chicken.`,
    glossary: [
      { word: 'habits', meaning: 'Things you do regularly' },
      { word: 'protein', meaning: 'A type of food that helps build muscles' },
      { word: 'vegetables', meaning: 'Plants that we eat, like carrots and broccoli' }
    ],
    questions: [
      {
        q: 'What should you eat every day?',
        options: ['Candy', 'Fruits and vegetables', 'Only meat'],
        answer: 'Fruits and vegetables'
      },
      {
        q: 'What is better than soda?',
        options: ['Coffee', 'Water', 'Juice'],
        answer: 'Water'
      },
      {
        q: 'What are examples of protein?',
        options: ['Fish and chicken', 'Bread and rice', 'Candy and cookies'],
        answer: 'Fish and chicken'
      }
    ]
  },

  // B1 Level
  {
    id: 'b1-1',
    level: 'B1',
    title: 'The Impact of Social Media',
    image: '/images/social-media.jpg',
    text: `Social media has changed how we communicate with each other. While it helps us stay connected with friends and family around the world, it can also cause problems. Some people spend too much time on social media and forget about real-life relationships. It is important to find a balance between online and offline activities.`,
    glossary: [
      { word: 'impact', meaning: 'A strong effect or influence' },
      { word: 'communicate', meaning: 'To share information or feelings with others' },
      { word: 'balance', meaning: 'Having equal amounts of different things' },
      { word: 'offline', meaning: 'Not connected to the internet' }
    ],
    questions: [
      {
        q: 'How has social media changed communication?',
        options: ['It made it worse', 'It changed how we communicate', 'It stopped communication'],
        answer: 'It changed how we communicate'
      },
      {
        q: 'What problem can social media cause?',
        options: ['People spend too much time on it', 'It costs too much money', 'It breaks computers'],
        answer: 'People spend too much time on it'
      },
      {
        q: 'What is important according to the text?',
        options: ['Using social media all day', 'Finding balance', 'Avoiding technology'],
        answer: 'Finding balance'
      }
    ]
  },
  {
    id: 'b1-2',
    level: 'B1',
    title: 'Climate Change and Daily Life',
    image: '/images/climate.jpg',
    text: `Climate change affects our daily lives in many ways. Weather patterns are becoming more unpredictable, with stronger storms and longer droughts. People are adapting by using renewable energy sources like solar panels and wind turbines. Small changes in our habits, such as recycling and using public transportation, can make a difference.`,
    glossary: [
      { word: 'unpredictable', meaning: 'Difficult to know what will happen' },
      { word: 'droughts', meaning: 'Long periods without rain' },
      { word: 'renewable', meaning: 'Can be used again and again' },
      { word: 'turbines', meaning: 'Machines that make electricity from wind' }
    ],
    questions: [
      {
        q: 'How are weather patterns changing?',
        options: ['They are becoming more predictable', 'They are becoming more unpredictable', 'They are staying the same'],
        answer: 'They are becoming more unpredictable'
      },
      {
        q: 'What are examples of renewable energy?',
        options: ['Coal and oil', 'Solar panels and wind turbines', 'Gas and wood'],
        answer: 'Solar panels and wind turbines'
      },
      {
        q: 'What small changes can help?',
        options: ['Buying more cars', 'Recycling and using public transport', 'Using more electricity'],
        answer: 'Recycling and using public transport'
      }
    ]
  }
];

export default readingMaterials;
//Adding B2, C1, and C2 levels
const additionalReadings = [
  // B2 Level
  {
    id: 'b2-1',
    level: 'B2',
    title: 'The Psychology of Decision Making',
    image: '/images/decisions.jpg',
    text: `Human decision-making is a complex process influenced by both rational thinking and emotional responses. Research shows that we often rely on mental shortcuts, called heuristics, to make quick decisions. However, these shortcuts can sometimes lead to biased judgments. Understanding our decision-making patterns can help us make better choices in both personal and professional contexts.`,
    glossary: [
      { word: 'rational', meaning: 'Based on logical thinking' },
      { word: 'heuristics', meaning: 'Mental shortcuts for quick decisions' },
      { word: 'biased', meaning: 'Unfairly influenced by personal opinions' },
      { word: 'contexts', meaning: 'Situations or circumstances' }
    ],
    questions: [
      {
        q: 'What influences human decision-making?',
        options: ['Only rational thinking', 'Only emotions', 'Both rational thinking and emotions'],
        answer: 'Both rational thinking and emotions'
      },
      {
        q: 'What are heuristics?',
        options: ['Complex calculations', 'Mental shortcuts', 'Emotional responses'],
        answer: 'Mental shortcuts'
      },
      {
        q: 'What can understanding decision patterns help with?',
        options: ['Making better choices', 'Avoiding all decisions', 'Making faster decisions only'],
        answer: 'Making better choices'
      }
    ]
  },
  {
    id: 'b2-2',
    level: 'B2',
    title: 'The Future of Remote Work',
    image: '/images/remote-work.jpg',
    text: `The pandemic has accelerated the adoption of remote work across various industries. Companies have discovered that many tasks can be performed effectively from home, leading to increased flexibility and reduced overhead costs. However, remote work also presents challenges such as maintaining team cohesion and ensuring work-life balance. The future workplace will likely be a hybrid model combining both remote and in-office work.`,
    glossary: [
      { word: 'accelerated', meaning: 'Made something happen faster' },
      { word: 'adoption', meaning: 'The process of starting to use something' },
      { word: 'overhead', meaning: 'Business costs like rent and utilities' },
      { word: 'cohesion', meaning: 'Unity and working well together' }
    ],
    questions: [
      {
        q: 'What has the pandemic done to remote work?',
        options: ['Stopped it completely', 'Accelerated its adoption', 'Made it illegal'],
        answer: 'Accelerated its adoption'
      },
      {
        q: 'What benefit do companies get from remote work?',
        options: ['Higher overhead costs', 'Reduced overhead costs', 'More office space needed'],
        answer: 'Reduced overhead costs'
      },
      {
        q: 'What will the future workplace likely be?',
        options: ['Only remote', 'Only in-office', 'A hybrid model'],
        answer: 'A hybrid model'
      }
    ]
  },

  // C1 Level
  {
    id: 'c1-1',
    level: 'C1',
    title: 'The Neuroscience of Creativity',
    image: '/images/creativity.jpg',
    text: `Recent advances in neuroscience have shed light on the intricate mechanisms underlying human creativity. Neuroimaging studies reveal that creative thinking involves a complex interplay between different brain networks, including the default mode network and the executive attention network. This research challenges the traditional notion of creativity as a purely right-brain phenomenon, demonstrating instead that it requires coordinated activity across multiple brain regions. Understanding these neural processes has implications for education, therapy, and artificial intelligence development.`,
    glossary: [
      { word: 'intricate', meaning: 'Very complicated and detailed' },
      { word: 'underlying', meaning: 'Forming the basis or foundation of something' },
      { word: 'interplay', meaning: 'The way things affect each other' },
      { word: 'phenomenon', meaning: 'An observable fact or event' }
    ],
    questions: [
      {
        q: 'What have neuroscience advances revealed about creativity?',
        options: ['It only uses the right brain', 'It involves complex brain network interactions', 'It cannot be studied scientifically'],
        answer: 'It involves complex brain network interactions'
      },
      {
        q: 'What does the research challenge?',
        options: ['The idea that creativity exists', 'The right-brain creativity notion', 'The use of brain imaging'],
        answer: 'The right-brain creativity notion'
      },
      {
        q: 'What fields could benefit from this research?',
        options: ['Only medicine', 'Education, therapy, and AI development', 'Only psychology'],
        answer: 'Education, therapy, and AI development'
      }
    ]
  },
  {
    id: 'c1-2',
    level: 'C1',
    title: 'Sustainable Architecture and Urban Planning',
    image: '/images/architecture.jpg',
    text: `Contemporary urban planning increasingly emphasizes sustainability and environmental consciousness. Architects and planners are integrating green building technologies, such as passive solar design and rainwater harvesting systems, into their projects. The concept of biophilic design, which incorporates natural elements into built environments, has gained traction as research demonstrates its positive effects on human well-being and productivity. These approaches represent a paradigm shift toward creating cities that work in harmony with natural ecosystems.`,
    glossary: [
      { word: 'contemporary', meaning: 'Belonging to the present time' },
      { word: 'biophilic', meaning: 'Relating to the love of living things and nature' },
      { word: 'traction', meaning: 'The extent to which an idea becomes popular' },
      { word: 'paradigm', meaning: 'A typical example or pattern of something' }
    ],
    questions: [
      {
        q: 'What does contemporary urban planning emphasize?',
        options: ['Only cost efficiency', 'Sustainability and environmental consciousness', 'Traditional building methods'],
        answer: 'Sustainability and environmental consciousness'
      },
      {
        q: 'What is biophilic design?',
        options: ['Using only artificial materials', 'Incorporating natural elements into buildings', 'Building only in forests'],
        answer: 'Incorporating natural elements into buildings'
      },
      {
        q: 'What do these approaches represent?',
        options: ['A return to old methods', 'A paradigm shift toward harmony with ecosystems', 'A focus on cheaper construction'],
        answer: 'A paradigm shift toward harmony with ecosystems'
      }
    ]
  },

  // C2 Level
  {
    id: 'c2-1',
    level: 'C2',
    title: 'Quantum Computing and Cryptographic Security',
    image: '/images/quantum.jpg',
    text: `The advent of quantum computing poses unprecedented challenges to contemporary cryptographic protocols. While classical computers rely on binary operations, quantum computers leverage quantum mechanical phenomena such as superposition and entanglement to perform calculations exponentially faster for certain problems. This computational advantage threatens the security of widely-used encryption algorithms, particularly those based on the mathematical difficulty of factoring large integers. Consequently, cryptographers are developing quantum-resistant algorithms to safeguard digital communications in the post-quantum era.`,
    glossary: [
      { word: 'unprecedented', meaning: 'Never done or known before' },
      { word: 'leverage', meaning: 'To use something to maximum advantage' },
      { word: 'superposition', meaning: 'A quantum state where particles exist in multiple states simultaneously' },
      { word: 'entanglement', meaning: 'A quantum phenomenon where particles become interconnected' }
    ],
    questions: [
      {
        q: 'What challenge does quantum computing pose?',
        options: ['It makes computers slower', 'It threatens cryptographic security', 'It eliminates the need for computers'],
        answer: 'It threatens cryptographic security'
      },
      {
        q: 'What quantum phenomena do quantum computers use?',
        options: ['Only binary operations', 'Superposition and entanglement', 'Traditional mathematical operations'],
        answer: 'Superposition and entanglement'
      },
      {
        q: 'What are cryptographers developing?',
        options: ['Faster classical computers', 'Quantum-resistant algorithms', 'Simpler encryption methods'],
        answer: 'Quantum-resistant algorithms'
      }
    ]
  },
  {
    id: 'c2-2',
    level: 'C2',
    title: 'The Epistemology of Scientific Knowledge',
    image: '/images/epistemology.jpg',
    text: `The philosophical examination of scientific knowledge raises fundamental questions about the nature of truth and certainty in empirical inquiry. Karl Popper's falsificationism posits that scientific theories cannot be definitively proven true but can only be corroborated through failed attempts at refutation. This perspective contrasts with logical positivism, which sought to establish scientific knowledge on unshakeable foundations. Contemporary philosophy of science embraces a more nuanced view, recognizing that scientific knowledge is provisional, contextual, and subject to revision based on new evidence and theoretical developments.`,
    glossary: [
      { word: 'epistemology', meaning: 'The study of knowledge and how we know things' },
      { word: 'empirical', meaning: 'Based on observation and experiment' },
      { word: 'falsificationism', meaning: 'The idea that theories must be testable and potentially disprovable' },
      { word: 'corroborated', meaning: 'Supported by evidence' }
    ],
    questions: [
      {
        q: 'What does Popper\'s falsificationism suggest?',
        options: ['Theories can be definitively proven', 'Theories can only be corroborated through failed refutation attempts', 'Scientific knowledge is impossible'],
        answer: 'Theories can only be corroborated through failed refutation attempts'
      },
      {
        q: 'How does contemporary philosophy of science view knowledge?',
        options: ['As absolute and unchanging', 'As provisional and subject to revision', 'As completely unreliable'],
        answer: 'As provisional and subject to revision'
      },
      {
        q: 'What did logical positivism seek to do?',
        options: ['Eliminate all scientific theories', 'Establish knowledge on unshakeable foundations', 'Prove all theories false'],
        answer: 'Establish knowledge on unshakeable foundations'
      }
    ]
  }
];

// Merge additional readings with the main array
readingMaterials.push(...additionalReadings);