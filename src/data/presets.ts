import { GradeBand, PaperType, QuestionCategory, SectionConfig } from '../types';

export const GRADE_BANDS: { id: GradeBand; label: string; badge?: string }[] = [
  { id: 'Grade 1st to 5th', label: 'Grade 1st to 5th' },
  { id: 'Grade 6th to 8th', label: 'Grade 6th to 8th', badge: 'Coming Soon' },
  { id: 'Grade 9th to 12th', label: 'Grade 9th to 12th', badge: 'Coming Soon' },
];

// STRICT CLASS/GRADE ONLY — NO SECTION LETTERS (A, B, C) APPENDED
export const PRIMARY_GRADES = [
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
];

export const PRIMARY_SUBJECTS = [
  'English',
  'Hindi',
  'Gujarati',
  'Mathematics',
  'EVS',
  'Science',
  'Social Studies',
];

export const ALL_26_MASTER_QUESTION_TYPES: {
  id: string;
  name: string;
  type: QuestionCategory;
  defaultCount: number;
  defaultMarks: number;
  description: string;
  isVisual?: boolean;
}[] = [
  {
    id: 'mcqs',
    name: 'Multiple Choice Questions (MCQs)',
    type: 'mcq',
    defaultCount: 5,
    defaultMarks: 1,
    description: '4-option objective choice questions (1 Mark each)',
  },
  {
    id: 'true_false',
    name: 'True or False / Yes or No',
    type: 'true_false',
    defaultCount: 3,
    defaultMarks: 1,
    description: 'State whether statements are True/False or Yes/No (1 Mark each)',
  },
  {
    id: 'fill_blanks',
    name: 'Fill in the Blanks',
    type: 'fill_blank',
    defaultCount: 5,
    defaultMarks: 1,
    description: 'Sentence completion with blank line & word help box (1 Mark each)',
  },
  {
    id: 'match',
    name: 'Match the Following',
    type: 'match',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Column A & Column B pairing exercise (3 Marks)',
  },
  {
    id: 'odd_one_out',
    name: 'Odd One Out',
    type: 'odd_one_out',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Identify and circle the odd item from each set (1 Mark each)',
  },
  {
    id: 'identify_picture',
    name: 'Identify the Picture / Object',
    type: 'identify_picture',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Identify the object or visual cue shown [📷 TEACHER IMAGE] (1 Mark each)',
    isVisual: true,
  },
  {
    id: 'correct_statement',
    name: 'Correct the Statement',
    type: 'correct_statement',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Rewrite the false statement correctly (1 Mark each)',
  },
  {
    id: 'identify_underlined',
    name: 'Identify the Underlined Word',
    type: 'identify_underlined',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Grammar category identification of the underlined word (1 Mark each)',
  },
  {
    id: 'context_clues',
    name: 'Context Clues / Word Meaning',
    type: 'context_clues',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Determine vocabulary meaning from sentence context (1 Mark each)',
  },
  {
    id: 'complete_pattern',
    name: 'Complete the Pattern / Series',
    type: 'complete_pattern',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Number, letter, or geometric pattern progression (1 Mark each)',
  },
  {
    id: 'unscramble',
    name: 'Unscramble / Jumbled Items',
    type: 'unscramble',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Rearrange jumbled letters or words to form meaningful items (1 Mark each)',
  },
  {
    id: 'give_two_examples',
    name: 'Give Two Examples',
    type: 'give_two_examples',
    defaultCount: 2,
    defaultMarks: 2,
    description: 'Provide two concrete examples for given scientific or linguistic terms (2 Marks each)',
  },
  {
    id: 'grid_puzzle',
    name: 'Grid / Word Search / Crossword Puzzle',
    type: 'grid_puzzle',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Letter grid search or simple vocabulary crossword puzzle (3 Marks)',
  },
  {
    id: 'do_as_directed',
    name: 'Do as Directed',
    type: 'do_as_directed',
    defaultCount: 3,
    defaultMarks: 1,
    description: 'Grammar and punctuation transformations as instructed (1 Mark each)',
  },
  {
    id: 'define_term',
    name: 'Define the Term / Very Short Answer',
    type: 'define_term',
    defaultCount: 2,
    defaultMarks: 1,
    description: 'Direct 1-line definition of foundational concepts (1 Mark each)',
  },
  {
    id: 'short_ans',
    name: 'Short Answer Questions',
    type: 'short',
    defaultCount: 2,
    defaultMarks: 2,
    description: '1 to 2 sentence answers with ruled response lines (2 Marks each)',
  },
  {
    id: 'give_reasons',
    name: 'Give Reasons',
    type: 'give_reasons',
    defaultCount: 2,
    defaultMarks: 2,
    description: 'Logical reasoning and scientific justification (2 Marks each)',
  },
  {
    id: 'differentiate',
    name: 'Differentiate Between',
    type: 'differentiate',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Tabular distinction between two related concepts (3 Marks)',
  },
  {
    id: 'word_problems',
    name: 'Word Problems / Story Sums',
    type: 'word_problems',
    defaultCount: 2,
    defaultMarks: 3,
    description: 'Real-life mathematical scenario problem-solving with working steps (3 Marks each)',
  },
  {
    id: 'label_diagram',
    name: 'Label the Diagram',
    type: 'label_diagram',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Label labeled pointer boxes on an illustration [📷 TEACHER IMAGE] (3 Marks)',
    isVisual: true,
  },
  {
    id: 'draw_color',
    name: 'Draw and Color / Sketch',
    type: 'draw_color',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Illustrate and color a specified diagram or object in the designated canvas (3 Marks)',
    isVisual: true,
  },
  {
    id: 'data_interpretation',
    name: 'Data Interpretation',
    type: 'data_interpretation',
    defaultCount: 1,
    defaultMarks: 3,
    description: 'Analyze a table, pictograph, or tally chart to answer questions (3 Marks)',
  },
  {
    id: 'map_work',
    name: 'Map Work',
    type: 'map_work',
    defaultCount: 1,
    defaultMarks: 2,
    description: 'Locate and mark key features on a schematic map [📷 TEACHER IMAGE] (2 Marks)',
    isVisual: true,
  },
  {
    id: 'case_based',
    name: 'Case-Based / Comprehension Passage',
    type: 'case_based',
    defaultCount: 1,
    defaultMarks: 4,
    description: 'Read a short passage/scenario followed by analytical questions (4 Marks)',
  },
  {
    id: 'long_ans',
    name: 'Long Answer / Process Explanation',
    type: 'long',
    defaultCount: 1,
    defaultMarks: 4,
    description: 'Step-by-step descriptive or thematic explanation (4 Marks)',
  },
  {
    id: 'picture_composition',
    name: 'Picture Composition / Creative Writing',
    type: 'creative_writing',
    defaultCount: 1,
    defaultMarks: 4,
    description: 'Observe visual clues [📷 TEACHER IMAGE] and write 3-4 descriptive sentences (4 Marks)',
    isVisual: true,
  },
];

export const createInitial26MasterSections = (paperType: PaperType = 'Tutorial'): SectionConfig[] => {
  return ALL_26_MASTER_QUESTION_TYPES.map((item) => {
    // 4 Tutorial standard sections:
    // 1. MCQs: 5 count, 1 mark = 5 marks
    // 3. Fill in the Blanks: 5 count, 1 mark = 5 marks
    // 16. Short Answer Questions: 3 count, 2 marks = 6 marks
    // 26. Picture Composition / Creative Writing: 1 count, 4 marks = 4 marks
    // Sum = 20 Marks (strictly max 20 Marks for Tutorial)
    const isTutorialDefault =
      item.id === 'mcqs' ||
      item.id === 'fill_blanks' ||
      item.id === 'short_ans' ||
      item.id === 'picture_composition';

    let count = item.defaultCount;
    if (item.id === 'short_ans') count = 3;
    if (item.id === 'picture_composition') count = 1;

    return {
      id: item.id,
      name: item.name,
      type: item.type,
      count: count,
      marksPerQuestion: item.defaultMarks,
      description: item.description,
      enabled: paperType === 'Tutorial' ? isTutorialDefault : false,
      hasImagePlaceholder: Boolean(item.isVisual),
    };
  });
};

// COMPLETE COLLINS CANARY CURRICULUM DATABASE MAPPING (GRADES 1–5)
export const COLLINS_CANARY_CURRICULUM: Record<string, Record<string, string[]>> = {
  'Grade 1': {
    English: [
      'Naming Words',
      'Action Words',
      'Describing Words',
      'Singular and Plural',
      'Position Words',
      'Meet My Family',
      'At the Zoo',
      'The Clever Crow',
      'The Little Red Hen',
      'The Toy Train',
      'A Day at the Park',
      'Fun with Friends',
      'Animal Helpers',
    ],
    Hindi: [
      'वर्णमाला और मात्रा ज्ञान',
      'बिना मात्रा के दो, तीन, चार अक्षर वाले शब्द',
      'आ, इ, ई की मात्रा',
      'उ, ऊ, ऋ की मात्रा',
      'नाम वाले शब्द (संज्ञा)',
      'एक और अनेक (वचन)',
      'रंगों और फलों के नाम',
      'सच्चा मित्र',
      'प्यासा कौआ',
    ],
    Gujarati: [
      'મૂળાક્ષર ઓળખ (સ્વર અને વ્યંજન)',
      'કાના વગરના સાદા શબ્દો',
      'કાના-માત્રા વાળા શબ્દો',
      'નામ વાળા શબ્દો (સંજ્ઞા)',
      'એક અને અનેક (વચન)',
      'મારું કુટુંબ અને શાળા',
      'પ્રાણીઓ અને પક્ષીઓ',
      'ચતુર કાગડો',
    ],
    Mathematics: [
      'Pre-Number Concepts',
      'Numbers 1 to 100',
      'Addition and Subtraction up to 20',
      'Basic Shapes',
      'Measurement',
      'Time & Money Basics',
    ],
    EVS: [
      'All About Me & My Body',
      'My Family & Home',
      'Cleanliness and Health',
      'Food We Eat',
      'Plants & Animals Around Us',
      'Air, Water & Weather',
      'Community Helpers',
    ],
  },
  'Grade 2': {
    English: [
      'Common and Proper Nouns',
      'Pronouns',
      'Simple Present and Past Tenses',
      'Conjunctions',
      'A Surprise for Teacher',
      'The Lost Kitten',
      'The Clever Mouse',
      'Helping Hands',
      'The Singing Tree',
      'Fun in the Rain',
      'The Wise Owl',
      'The Magic Paintbrush',
    ],
    Hindi: [
      'ए, ऐ, ओ, औ की मात्रा',
      'अनुस्वार और विसर्ग',
      'संज्ञा और सर्वनाम',
      'विलोम शब्द और पर्यायवाची',
      'भालू ने खेली फुटबॉल',
      'म्याऊँ, म्याऊँ! (कविता)',
      'अधिक बलवान कौन?',
      'दोस्त की मदद',
      'मेरी किताब',
    ],
    Gujarati: [
      'જોડાક્ષરો અને માત્રાઓ',
      'નામ અને સર્વનામ',
      'વિરોધી અને સમાનાર્થી શબ્દો',
      'વાર્તા: આનંદી કાગડો',
      'કવિતા: નાની મારી આંખ',
      'વાંદરાને વાંચતા ન આવડે',
      'શાળા તત્પરતા પ્રવૃત્તિઓ',
    ],
    Mathematics: [
      'Numbers up to 1000',
      'Addition and Subtraction with Regrouping',
      'Multiplication Basics',
      'Division Basics',
      'Shapes & Patterns',
      'Time, Calendar & Money',
    ],
    EVS: [
      'My Body Organs',
      'Houses & Families',
      'Food for Health',
      'Clothes & Seasons',
      'Plant & Animal Worlds',
      'Means of Transport',
      'Air, Water & Sky',
    ],
  },
  'Grade 3': {
    English: [
      'Noun Types',
      'Articles',
      'Subject and Predicate',
      'Adverbs',
      'Prepositions',
      'Punctuation',
      'The Magic Lamp',
      'The Brave Little Kite',
      'A Visit to the Village',
      'The Clever Jackal',
      'The Golden Bird',
      'Alice in Wonderland',
      'The Star',
      'A Trip to Space',
    ],
    Hindi: [
      'संज्ञा के भेद (व्यक्तिवाचक, जातिवाचक)',
      'सर्वनाम और विशेषण',
      'क्रिया और काल',
      'मुहावरे और विराम चिह्न',
      'शेखीबाज़ मक्खी',
      'चाँद वाली अम्मा',
      'बहादुर बित्तो',
      'हमसे सब कहते',
    ],
    Gujarati: [
      'નામપદ અને ક્રિયાપદ',
      'વિશેષણ અને ક્રિયાવિશેષણ',
      'વિરામચિહ્નો',
      'સાચી હજ',
      'સસલાની ચતુરાઈ',
      'પક્ષીઓની બોલી અને માળા',
      'સિંહ અને ઉંદર',
    ],
    Mathematics: [
      '4-Digit Numbers',
      'Addition and Subtraction (with carry-over / borrowing)',
      'Multiplication (2-digit)',
      'Division (Equal Grouping)',
      'Intro to Fractions',
      'Geometry (Lines & Rays)',
      'Data Handling',
    ],
    Science: [
      'Living and Non-Living Things',
      'Parts of a Plant',
      'Birds & Insects',
      'The Human Body',
      'States of Matter',
      'Force, Work & Energy',
      'Light & Sound',
    ],
    'Social Studies': [
      'The Earth (Shape & Movements)',
      'Maps & Globes',
      'Physical Features of India',
      'Indian States',
      'Transport & Communication',
      'National Symbols',
      'Early Humans',
      'Festivals',
    ],
  },
  'Grade 4': {
    English: [
      'Sentence Kinds',
      'Gender Nouns',
      'Adjectives and Degrees of Comparison',
      'Tenses',
      'The Happy Prince',
      'A Handful of Salt',
      'The Trumpet of the Swans',
      'A Night in June',
      'Mowgli\'s Brothers',
      'The Giant\'s Garden',
      'The Land of Storybooks',
      'The Clever Magistrate',
    ],
    Hindi: [
      'संज्ञा, सर्वनाम और कारक',
      'काल के प्रकार (भूत, वर्तमान, भविष्य)',
      'विलोम, पर्यायवाची और अनेकार्थी शब्द',
      'मन के भोले-भाले बादल',
      'जैसी करनी वैसी भरनी',
      'किरमिच की गेंद',
      'दोस्त की पोशाक',
    ],
    Gujarati: [
      'વાક્યના પ્રકારો',
      'લિંગ અને વચન',
      'રૂઢિપ્રયોગો અને કહેવતો',
      'પત્ર લેખન અને વાર્તા',
      'સાદા અને સંયુક્ત વાક્યો',
      'સુંદર સુંદર (કાવ્ય)',
      'લાખેણો વણઝારો',
    ],
    Mathematics: [
      'Large Numbers (5-6 Digits)',
      '4 Fundamental Operations',
      'Factors & Multiples',
      'Fractions',
      'Metric Measures',
      'Geometry (Angles & Circles)',
      'Perimeter & Area',
    ],
    Science: [
      'Plant Adaptations',
      'Food & Digestion',
      'Teeth & Microbes',
      'Force, Work & Energy',
      'The Solar System',
      'Weather & Water Cycle',
    ],
    'Social Studies': [
      'Physical Divisions of India',
      'Northern Mountains & Plains',
      'Great Indian Desert',
      'Climate',
      'Natural Resources',
      'Agriculture & Industries',
      'Government & Civic Duties',
    ],
  },
  'Grade 5': {
    English: [
      'Abstract and Collective Nouns',
      'Subject-Verb Agreement',
      'Active and Passive Voice',
      'Direct and Indirect Speech',
      'Modals',
      'Gulliver in Lilliput',
      'Oliver Asks for More',
      'The Daffodils',
      'A Lesson in Life',
      'Tom Sawyer',
      'Pied Piper',
      'The Secret Garden',
    ],
    Hindi: [
      'संधि और समास का परिचय',
      'उपसर्ग और प्रत्यय',
      'मुहावरे और लोकोक्तियाँ',
      'राख की रस्सी',
      'फसलों का त्योहार',
      'खिलौनेवाला',
      'नन्हा फनकार',
      'वे दिन भी क्या दिन थे',
    ],
    Gujarati: [
      'અલંકાર અને સંધિ પરિચય',
      'જોડણીના નિયમો',
      'શબ્દભંડોળ અને અર્થભેદ',
      'ચબૂતરો',
      'ઠંડી (કાવ્ય)',
      'મહેનતનો રોટલો',
      'નર્મદા મૈયા',
    ],
    Mathematics: [
      'Large Numbers (7-8 Digits)',
      'HCF & LCM',
      'Decimal Operations',
      'Percentage, Profit & Loss',
      'Geometry (Triangles & Quads)',
      'Volume of Cubes & Cuboids',
    ],
    Science: [
      'Plant Reproduction',
      'Animal Adaptations',
      'Skeletal & Nervous Systems',
      'Health & Diseases',
      'Rocks & Minerals',
      'Soil Conservation',
      'Natural Disasters',
      'Pollution',
    ],
    'Social Studies': [
      'Latitudes & Longitudes',
      'Reading Maps',
      'Weather & Climate',
      'Democratic Republic of Congo',
      'United Nations',
      'India\'s Freedom Struggle',
      'The Indian Constitution',
    ],
  },
};

// Helper: Available Subjects for Grade (Grades 1-5)
// English, Hindi, Gujarati, Mathematics, EVS (Grades 1-2 only), Science (Grades 3-5 only), Social Studies (Grades 3-5 only)
export const getAvailableSubjectsForGrade = (grade: string): string[] => {
  if (grade === 'Grade 1' || grade === 'Grade 2') {
    return ['English', 'Hindi', 'Gujarati', 'Mathematics', 'EVS'];
  }
  // Grade 3, Grade 4, Grade 5
  return ['English', 'Hindi', 'Gujarati', 'Mathematics', 'Science', 'Social Studies'];
};

// Helper: Cascading Topics for Grade & Subject
export const getTopicsForGradeAndSubject = (grade: string, subject: string): string[] => {
  const gradeData = COLLINS_CANARY_CURRICULUM[grade];
  if (gradeData && gradeData[subject]) {
    return gradeData[subject];
  }
  return SUBJECT_TOPICS[subject] || [
    'Unit 1: Fundamentals',
    'Unit 2: Core Concepts',
    'Unit 3: Applications',
  ];
};

export const SUBJECT_TOPICS: Record<string, string[]> = {
  English: COLLINS_CANARY_CURRICULUM['Grade 2'].English,
  Hindi: COLLINS_CANARY_CURRICULUM['Grade 2'].Hindi,
  Gujarati: COLLINS_CANARY_CURRICULUM['Grade 2'].Gujarati,
  Mathematics: COLLINS_CANARY_CURRICULUM['Grade 2'].Mathematics,
  EVS: COLLINS_CANARY_CURRICULUM['Grade 2'].EVS,
  Science: COLLINS_CANARY_CURRICULUM['Grade 3'].Science,
  'Social Studies': COLLINS_CANARY_CURRICULUM['Grade 3']['Social Studies'],
};

export const MASTER_CBSE_QUESTION_TYPES = ALL_26_MASTER_QUESTION_TYPES;

export const DEFAULT_INSTRUCTIONS = [
  'All questions are compulsory in this assessment.',
  'Read each question carefully before writing answers.',
  'Write answers neatly in the designated lines or spaces provided.',
];
