export type GradeBand =
  | 'Grade 1st to 5th'
  | 'Grade 6th to 8th'
  | 'Grade 9th to 12th';

export type QuestionCategory =
  | 'mcq'
  | 'true_false'
  | 'fill_blank'
  | 'match'
  | 'odd_one_out'
  | 'identify_picture'
  | 'correct_statement'
  | 'identify_underlined'
  | 'context_clues'
  | 'complete_pattern'
  | 'unscramble'
  | 'give_two_examples'
  | 'grid_puzzle'
  | 'do_as_directed'
  | 'define_term'
  | 'short'
  | 'give_reasons'
  | 'differentiate'
  | 'word_problems'
  | 'label_diagram'
  | 'draw_color'
  | 'data_interpretation'
  | 'map_work'
  | 'case_based'
  | 'long'
  | 'creative_writing'
  | 'custom';

export interface SectionConfig {
  id: string;
  name: string;
  type: QuestionCategory;
  count: number;
  marksPerQuestion: number;
  description?: string;
  enabled?: boolean;
  hasImagePlaceholder?: boolean;
}

export type PaperType = 'Tutorial' | 'Worksheet' | 'Question Paper' | '';

export interface ExamConfig {
  schoolName: string; // "URMI SCHOOL, SAMA"
  board: string; // "CBSE"
  gradeBand: GradeBand;
  paperType: PaperType; // Tutorial | Worksheet | Question Paper
  grade: string; // strictly class/grade only: "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"
  subject: string;
  date: string; // e.g. "2026-10-20" or "20/10/2026"
  tutorialNumber: string; // e.g. "1", "2"
  examName?: string; // Optional exam title
  timeAllowed: string;
  totalMarks: number; // Tutorials strictly capped at Max 20 Marks; Question Papers range from 20 to 80 Marks
  selectedTopics: string[]; // Custom entered topics or uploaded textbook content
  customTopicsText?: string;
  grammarWritingTopics?: string; // Language Topics (Grammar & Writing)
  customSource?: string; // Custom Uploaded Source Material (PDF/Image/Doc text)
  textbookContext?: string; // Default Textbook Context
  difficulty: 'Easy' | 'Balanced' | 'Challenging';
  boardFormat: string;
  generalInstructions?: string[];
  sections: SectionConfig[];
}

export interface QuestionItem {
  id: string;
  questionNumber: number | string;
  type?: QuestionCategory;
  text: string;
  contextPassage?: string;
  options?: string[];
  blankPrompt?: string;
  marks: number;
  internalChoice?: string;
  hasImagePlaceholder?: boolean;
  customUploadedImage?: string;
  imageWidth?: 'small' | 'medium' | 'large' | 'full';
  wordClues?: string;
}

export interface PaperSection {
  id: string;
  name: string;
  instructions?: string;
  totalMarks: number;
  questions: QuestionItem[];
}

export interface ExamPaperData {
  header: {
    schoolName: string;
    board: string; // CBSE
    paperType: PaperType;
    examName?: string;
    subject: string;
    grade: string; // strictly Grade X without section letter
    date?: string;
    tutorialNumber?: string;
    timeAllowed: string;
    totalMarks: number;
    generalInstructions?: string[]; // strictly empty for Tutorials
    academicYear?: string;
  };
  sections: PaperSection[];
  markdown?: string;
}

export interface AnswerItem {
  questionNumber: number | string;
  sectionName: string;
  questionSnippet: string;
  correctOption?: string;
  modelAnswer: string;
  markingScheme: string[];
  marks: number;
  keywords?: string[];
  rubric?: string;
}

export interface AnswerKeyData {
  summary: {
    schoolName?: string;
    board?: string;
    paperType?: PaperType;
    subject: string;
    grade: string;
    date?: string;
    tutorialNumber?: string;
    totalMarks: number;
  };
  answers: AnswerItem[];
}

export interface GeneratedExamPayload {
  isPlaceholder?: boolean;
  placeholderMessage?: string;
  paper: ExamPaperData;
  answerKey: AnswerKeyData;
  metadata?: {
    generatedAt: string;
    modelUsed: string;
  };
}
