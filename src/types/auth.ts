import { ExamConfig, GeneratedExamPayload, PaperType } from '../types';

export interface TeacherProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  school: string;
  gradeBand: string;
  department: string;
  employeeId: string;
  avatarUrl?: string;
  joinedDate: string;
  loginMethod: 'gmail' | 'email' | 'phone';
  preferredBoard: string;
}

export interface LibraryPaperItem {
  id: string;
  title: string;
  paperType: PaperType;
  grade: string;
  subject: string;
  totalMarks: number;
  date: string;
  questionCount: number;
  topics: string[];
  config: ExamConfig;
  payload: GeneratedExamPayload;
  isDraft?: boolean;
  lastModified: string;
}
