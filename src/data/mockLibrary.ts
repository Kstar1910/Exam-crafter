import { LibraryPaperItem } from '../types/auth';
import { INITIAL_EXAM_PAYLOAD } from './defaultExam';
import { createInitial26MasterSections } from './presets';

const STORAGE_LIBRARY_KEY = 'urmi_assessment_library_items';

export const INITIAL_MOCK_LIBRARY: LibraryPaperItem[] = [
  {
    id: 'lib-tut-01',
    title: 'Tutorial Assessment 1: Nouns & Reading Comprehension',
    paperType: 'Tutorial',
    grade: 'Grade 2',
    subject: 'English',
    totalMarks: 20,
    date: '20/10/2026',
    questionCount: 9,
    topics: ['Common and Proper Nouns', 'Pronouns', "Haldi's Adventure", 'First Day at School'],
    isDraft: false,
    lastModified: '2026-10-22T08:30:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Tutorial',
      subject: 'English',
      grade: 'Grade 2',
      date: '20/10/2026',
      tutorialNumber: '1',
      examName: 'Tutorial Assessment 1',
      timeAllowed: '45 Mins',
      totalMarks: 20,
      selectedTopics: ['Common and Proper Nouns', 'Pronouns'],
      customTopicsText: '',
      grammarWritingTopics: 'Naming words (Nouns), Opposite words, Punctuation.',
      customSource: 'NCERT Mridang Grade 2: First Day at School and Haldis Adventure.',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: [],
      sections: createInitial26MasterSections('Tutorial'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-tut-02',
    title: 'Tutorial Assessment 2: Basic Shapes & Numbers to 50',
    paperType: 'Tutorial',
    grade: 'Grade 1',
    subject: 'Mathematics',
    totalMarks: 20,
    date: '18/10/2026',
    questionCount: 8,
    topics: ['Shapes & Space', 'Numbers 1 to 50', 'Simple Addition'],
    isDraft: false,
    lastModified: '2026-10-21T14:15:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Tutorial',
      subject: 'Mathematics',
      grade: 'Grade 1',
      date: '18/10/2026',
      tutorialNumber: '2',
      examName: 'Tutorial Assessment 2',
      timeAllowed: '40 Mins',
      totalMarks: 20,
      selectedTopics: ['Shapes & Space', 'Numbers 1 to 50'],
      customTopicsText: '',
      grammarWritingTopics: '',
      difficulty: 'Easy',
      boardFormat: 'CBSE',
      generalInstructions: [],
      sections: createInitial26MasterSections('Tutorial'),
    },
    payload: {
      paper: {
        header: {
          schoolName: 'URMI SCHOOL, SAMA',
          board: 'CBSE',
          paperType: 'Tutorial',
          examName: 'Tutorial Assessment 2',
          subject: 'Mathematics',
          grade: 'Grade 1',
          date: '18/10/2026',
          tutorialNumber: '2',
          timeAllowed: '40 Mins',
          totalMarks: 20,
          academicYear: '2026-2027',
          generalInstructions: [],
        },
        sections: [
          {
            id: 'sec-1',
            name: 'SECTION A: IDENTIFY AND TICK (✓)',
            instructions: 'Tick (✓) the correct answer:',
            totalMarks: 5,
            questions: [
              {
                id: 'm1',
                questionNumber: 1,
                type: 'mcq',
                text: 'Which shape has 3 sides and 3 corners?',
                options: ['A) Circle', 'B) Triangle', 'C) Square', 'D) Rectangle'],
                marks: 1,
              },
              {
                id: 'm2',
                questionNumber: 2,
                type: 'mcq',
                text: 'What comes just after 39?',
                options: ['A) 38', 'B) 40', 'C) 41', 'D) 50'],
                marks: 1,
              },
            ],
          },
          {
            id: 'sec-2',
            name: 'SECTION B: FILL IN THE BLANKS',
            instructions: 'Write the correct number in the box:',
            totalMarks: 5,
            questions: [
              {
                id: 'm3',
                questionNumber: 3,
                type: 'fill_blank',
                text: '4 + 5 = _____',
                blankPrompt: '_____',
                marks: 1,
              },
            ],
          },
        ],
      },
      answerKey: {
        summary: {
          schoolName: 'URMI SCHOOL, SAMA',
          board: 'CBSE',
          paperType: 'Tutorial',
          subject: 'Mathematics',
          grade: 'Grade 1',
          date: '18/10/2026',
          tutorialNumber: '2',
          totalMarks: 20,
        },
        answers: [
          {
            questionNumber: 1,
            sectionName: 'SECTION A',
            questionSnippet: 'Which shape has 3 sides...',
            correctOption: 'B) Triangle',
            modelAnswer: 'Triangle',
            markingScheme: ['1 mark for correct identification'],
            marks: 1,
          },
        ],
      },
    },
  },
  {
    id: 'lib-tut-03',
    title: 'Tutorial Assessment 3: Plants & Living Things',
    paperType: 'Tutorial',
    grade: 'Grade 3',
    subject: 'EVS',
    totalMarks: 20,
    date: '15/10/2026',
    questionCount: 8,
    topics: ['Poonam’s Day Out', 'The Plant Fairy', 'Leaves & Photosynthesis'],
    isDraft: false,
    lastModified: '2026-10-20T11:20:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Tutorial',
      subject: 'EVS',
      grade: 'Grade 3',
      date: '15/10/2026',
      tutorialNumber: '3',
      examName: 'Tutorial Assessment 3',
      timeAllowed: '45 Mins',
      totalMarks: 20,
      selectedTopics: ['Poonam’s Day Out', 'The Plant Fairy'],
      customTopicsText: '',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: [],
      sections: createInitial26MasterSections('Tutorial'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-ws-01',
    title: 'Worksheet: Area, Perimeter & Symmetry Exploration',
    paperType: 'Worksheet',
    grade: 'Grade 4',
    subject: 'Mathematics',
    totalMarks: 25,
    date: '19/10/2026',
    questionCount: 10,
    topics: ['Perimeter and Area', 'Shapes and Patterns', 'Symmetry'],
    isDraft: true,
    lastModified: '2026-10-22T07:45:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Worksheet',
      subject: 'Mathematics',
      grade: 'Grade 4',
      date: '19/10/2026',
      tutorialNumber: '',
      examName: 'Math Practice Worksheet',
      timeAllowed: '50 Mins',
      totalMarks: 25,
      selectedTopics: ['Perimeter and Area', 'Shapes and Patterns'],
      customTopicsText: '',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: ['Attempt all questions.', 'Draw neat diagrams where required.'],
      sections: createInitial26MasterSections('Worksheet'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-ws-02',
    title: 'Worksheet: Action Verbs, Tenses & Story Writing',
    paperType: 'Worksheet',
    grade: 'Grade 3',
    subject: 'English',
    totalMarks: 20,
    date: '16/10/2026',
    questionCount: 8,
    topics: ['Verbs (Doing Words)', 'Present & Past Tense', 'Picture Composition'],
    isDraft: false,
    lastModified: '2026-10-19T16:00:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Worksheet',
      subject: 'English',
      grade: 'Grade 3',
      date: '16/10/2026',
      tutorialNumber: '',
      examName: 'English Grammar Worksheet',
      timeAllowed: '45 Mins',
      totalMarks: 20,
      selectedTopics: ['Action Verbs', 'Tenses'],
      customTopicsText: '',
      grammarWritingTopics: 'Present and Past tense, Story writing in 5 lines.',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: ['Read instructions carefully.'],
      sections: createInitial26MasterSections('Worksheet'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-ws-03',
    title: 'Worksheet: Birds, Nests & Food Chains',
    paperType: 'Worksheet',
    grade: 'Grade 3',
    subject: 'Science',
    totalMarks: 20,
    date: '14/10/2026',
    questionCount: 7,
    topics: ['Flying High', 'What is Cooking', 'Animals and Their Shelter'],
    isDraft: false,
    lastModified: '2026-10-17T12:00:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Worksheet',
      subject: 'Science',
      grade: 'Grade 3',
      date: '14/10/2026',
      tutorialNumber: '',
      examName: 'Birds & Habitat Worksheet',
      timeAllowed: '40 Mins',
      totalMarks: 20,
      selectedTopics: ['Flying High', 'What is Cooking'],
      customTopicsText: '',
      difficulty: 'Easy',
      boardFormat: 'CBSE',
      generalInstructions: ['Answer neatly.'],
      sections: createInitial26MasterSections('Worksheet'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-qp-01',
    title: 'Periodic Assessment 2: Comprehensive Evaluation',
    paperType: 'Question Paper',
    grade: 'Grade 5',
    subject: 'Mathematics',
    totalMarks: 50,
    date: '12/10/2026',
    questionCount: 18,
    topics: ['The Fish Tale (Large Numbers)', 'Shapes and Angles', 'How Many Squares (Area)', 'Parts and Wholes (Fractions)'],
    isDraft: false,
    lastModified: '2026-10-22T06:50:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Question Paper',
      subject: 'Mathematics',
      grade: 'Grade 5',
      date: '12/10/2026',
      tutorialNumber: '',
      examName: 'Periodic Assessment 2',
      timeAllowed: '2 Hours',
      totalMarks: 50,
      selectedTopics: ['The Fish Tale', 'Shapes and Angles', 'Parts and Wholes'],
      customTopicsText: '',
      difficulty: 'Challenging',
      boardFormat: 'CBSE',
      generalInstructions: [
        'The question paper contains 5 sections: Section A to E.',
        'Section A comprises 10 MCQs of 1 mark each.',
        'Section B comprises 4 Short Answer type questions of 2 marks each.',
        'Section C comprises 3 Short Answer type questions of 3 marks each.',
        'Section D comprises 2 Long Answer questions of 5 marks each.',
        'Section E has 1 Case-based question of 4 marks.',
      ],
      sections: createInitial26MasterSections('Question Paper'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-qp-02',
    title: 'Mid-Term Summative Assessment: English Literature & Language',
    paperType: 'Question Paper',
    grade: 'Grade 4',
    subject: 'English',
    totalMarks: 40,
    date: '10/10/2026',
    questionCount: 15,
    topics: ['Wake Up! (Poem)', 'Neha’s Alarm Clock', 'Noses', 'The Little Fir Tree', 'Formal Letter Writing'],
    isDraft: false,
    lastModified: '2026-10-18T10:00:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Question Paper',
      subject: 'English',
      grade: 'Grade 4',
      date: '10/10/2026',
      tutorialNumber: '',
      examName: 'Mid-Term Summative Assessment',
      timeAllowed: '1.5 Hours',
      totalMarks: 40,
      selectedTopics: ['Wake Up!', 'Nehas Alarm Clock', 'The Little Fir Tree'],
      customTopicsText: '',
      grammarWritingTopics: 'Prepositions, Conjunctions, Formal leave application.',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: [
        'All sections are compulsory.',
        'Write answers clearly in the specified space.',
      ],
      sections: createInitial26MasterSections('Question Paper'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
  {
    id: 'lib-qp-03',
    title: 'Term 1 Formal Evaluation: Environmental Studies',
    paperType: 'Question Paper',
    grade: 'Grade 2',
    subject: 'EVS',
    totalMarks: 30,
    date: '08/10/2026',
    questionCount: 12,
    topics: ['My Body & Senses', 'Food We Eat', 'Clothes We Wear', 'Safety First'],
    isDraft: false,
    lastModified: '2026-10-15T09:30:00Z',
    config: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Question Paper',
      subject: 'EVS',
      grade: 'Grade 2',
      date: '08/10/2026',
      tutorialNumber: '',
      examName: 'Term 1 Evaluation',
      timeAllowed: '1 Hour',
      totalMarks: 30,
      selectedTopics: ['My Body & Senses', 'Food We Eat', 'Safety First'],
      customTopicsText: '',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: ['Read each question carefully before writing.'],
      sections: createInitial26MasterSections('Question Paper'),
    },
    payload: INITIAL_EXAM_PAYLOAD,
  },
];

/**
 * Gets all library items from localStorage (or fallback to INITIAL_MOCK_LIBRARY)
 */
export function getStoredLibraryItems(): LibraryPaperItem[] {
  if (typeof window === 'undefined') return INITIAL_MOCK_LIBRARY;
  try {
    const raw = localStorage.getItem(STORAGE_LIBRARY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load library items from localStorage:', e);
  }
  return INITIAL_MOCK_LIBRARY;
}

/**
 * Saves a paper to the library in localStorage
 */
export function savePaperToLibrary(paper: LibraryPaperItem): LibraryPaperItem[] {
  const current = getStoredLibraryItems();
  const index = current.findIndex((p) => p.id === paper.id);
  let updated: LibraryPaperItem[];

  if (index >= 0) {
    updated = [...current];
    updated[index] = { ...paper, lastModified: new Date().toISOString() };
  } else {
    updated = [{ ...paper, lastModified: new Date().toISOString() }, ...current];
  }

  try {
    localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save paper to localStorage:', e);
  }

  return updated;
}

/**
 * Gets the 3 most recently created/modified papers for Quick Resume
 */
export function getRecentDrafts(): LibraryPaperItem[] {
  const all = getStoredLibraryItems();
  return [...all]
    .sort((a, b) => new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime())
    .slice(0, 3);
}
