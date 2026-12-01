import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI SDK server-side
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

app.get('/api/status', (req: Request, res: Response) => {
  res.json({
    hasApiKey: Boolean(apiKey && apiKey.length > 5),
    model: 'gemini-3.8-flash',
  });
});

app.post('/api/generate-exam', async (req: Request, res: Response): Promise<void> => {
  try {
    const config = req.body;

    if (!config || !config.subject) {
      res.status(400).json({ error: 'Missing assessment parameters or subject.' });
      return;
    }

    const {
      schoolName = 'URMI SCHOOL, SAMA',
      board = 'CBSE',
      gradeBand = 'Grade 1st to 5th',
      paperType = 'Tutorial',
      subject = 'English',
      grade = 'Grade 2',
      date = '20/10/2026',
      tutorialNumber = '1',
      examName = 'Tutorial Assessment 1',
      timeAllowed = '45 Mins',
      totalMarks = 20,
      selectedTopics = [],
      customTopicsText = '',
      grammarWritingTopics = '',
      customSource = '',
      textbookContext = '',
      difficulty = 'Balanced',
      sections = [],
    } = config;

    // Strictly class/grade only; do NOT append section letters like A, B, or C
    const cleanGrade = (grade || 'Grade 2').replace(/\s*[A-Z]$/, '').trim();
    const isTutorial = paperType === 'Tutorial';
    const effectiveMarks = isTutorial ? Math.min(20, Number(totalMarks) || 20) : Number(totalMarks) || 20;

    // STEP 1: ASSESSMENT ENTRY & GRADE BAND ROUTING
    if (gradeBand === 'Grade 6th to 8th' || gradeBand === 'Grade 9th to 12th') {
      const placeholderText = `Blueprint configuration for Grades 6–12 is currently in development. Generating a basic curriculum template for ${gradeBand} based on generic frameworks.`;

      res.json({
        isPlaceholder: true,
        placeholderMessage: placeholderText,
        paper: {
          header: {
            schoolName: schoolName,
            board: board,
            paperType: paperType,
            examName: `${examName} (${gradeBand} Preview)`,
            subject: subject,
            grade: cleanGrade,
            date: date,
            tutorialNumber: tutorialNumber,
            timeAllowed: timeAllowed,
            totalMarks: effectiveMarks,
            generalInstructions: isTutorial
              ? []
              : [
                  'Note: This is a placeholder curriculum template for ' + gradeBand + '.',
                  'Full blueprint configuration for Grades 6–12 is currently under active development.',
                  'All questions are representative of the core syllabus.',
                ],
          },
          sections: [
            {
              id: 'sec-preview-1',
              name: 'Section A: Foundational Concepts & MCQs',
              instructions: 'Select the correct option for each question (1 Mark each):',
              totalMarks: 5,
              questions: [
                {
                  id: 'qp-1',
                  questionNumber: 1,
                  type: 'mcq',
                  text: `Sample core conceptual item for ${cleanGrade} ${subject}. Identify the fundamental definition:`,
                  options: [
                    'A) Option A (Core principle)',
                    'B) Option B (Alternative)',
                    'C) Option C (Distractor)',
                    'D) Option D (Application)',
                  ],
                  marks: 1,
                },
                {
                  id: 'qp-2',
                  questionNumber: 2,
                  type: 'mcq',
                  text: `Which of the following is accurate according to the curriculum standard?`,
                  options: [
                    'A) Standard formulation',
                    'B) Common misconception',
                    'C) Inverted rule',
                    'D) None of the above',
                  ],
                  marks: 1,
                },
              ],
            },
            {
              id: 'sec-preview-2',
              name: 'Section B: Short Analytical & Descriptive Questions',
              instructions: 'Answer with clear explanation (3 Marks each):',
              totalMarks: 6,
              questions: [
                {
                  id: 'qp-3',
                  questionNumber: 3,
                  type: 'short',
                  text: `Explain the central theoretical framework of the chosen chapter in 40–50 words.`,
                  marks: 3,
                },
                {
                  id: 'qp-4',
                  questionNumber: 4,
                  type: 'short',
                  text: `Differentiate between key terminology and provide a real-life contextual example.`,
                  marks: 3,
                },
              ],
            },
          ],
        },
        answerKey: {
          summary: {
            schoolName: schoolName,
            board: board,
            paperType: paperType,
            subject: subject,
            grade: cleanGrade,
            date: date,
            tutorialNumber: tutorialNumber,
            totalMarks: effectiveMarks,
          },
          answers: [
            {
              questionNumber: 1,
              sectionName: 'Section A',
              questionSnippet: 'Core conceptual item',
              correctOption: 'A) Option A (Core principle)',
              modelAnswer: 'Option A presents the verified standard definition.',
              markingScheme: ['1 Mark for selecting option A'],
              marks: 1,
            },
            {
              questionNumber: 3,
              sectionName: 'Section B',
              questionSnippet: 'Theoretical framework explanation',
              modelAnswer: 'Comprehensive conceptual breakdown following the NCERT/CBSE guidelines.',
              markingScheme: ['1.5 Marks for definition', '1.5 Marks for contextual justification'],
              marks: 3,
            },
          ],
        },
        metadata: {
          generatedAt: new Date().toISOString(),
          modelUsed: 'template-router',
        },
      });
      return;
    }

    // GRADE 1st to 5th ASSESSMENT PIPELINE
    if (!apiKey) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured in the environment. Please check settings.',
      });
      return;
    }

    const topicsCombined = [
      ...(Array.isArray(selectedTopics) ? selectedTopics : []),
      customTopicsText ? `Custom: ${customTopicsText}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    const activeSections = (Array.isArray(sections) ? sections : []).filter(
      (s: any) => s.enabled !== false && Number(s.count) > 0
    );

    const targetSections = activeSections.length > 0 ? activeSections : sections;

    const sectionsSummary = targetSections
      .map(
        (s: any, idx: number) =>
          `- Section ${String.fromCharCode(65 + idx)} (${s.name || s.type}): Exactly ${s.count} question(s), ${s.marksPerQuestion} mark(s) each (Total for section: ${s.count * s.marksPerQuestion} marks). Type: ${s.type}. ${s.description || ''}`
      )
      .join('\n');

    const prompt = `
You are an expert CBSE primary school educator. Your task is to generate a highly accurate, age-appropriate assessment paper based strictly on the provided textbook extracts and teacher parameters.

INPUT PARAMETERS:
* Grade: ${cleanGrade}
* Subject: ${subject}
* Total Marks: ${effectiveMarks}
* Assessment Type: ${paperType || examName || 'Worksheet'}
• Line Spacing: 1.15 lines
• Paragraph Spacing (After): 8 points
• Paragraph Spacing (Before): 0 points
• Default Font: Times New Roman (13 pt), Solid Black
• Board Header Standard: CBSE 2026-27
* Textbook Source Text: 
"""
${customSource || textbookContext || topicsCombined || 'Standard CBSE NCERT Primary Curriculum Context'}
"""
* Language / Grammar Topics (if applicable):
"""
${grammarWritingTopics || 'Follow grade-level CBSE primary language standards.'}
"""
* Question Breakdown: 
${sectionsSummary}

GENERATION RULES:
1. Strict Source Alignment: Use ONLY the vocabulary, concepts, and facts present in the provided "Textbook Source Text". Do not introduce external advanced concepts.
2. Question Formatting:
   - Number questions sequentially (Q1, Q2, Q3...).
   - Place the marks for each question on the far right (e.g., [1] or [2]).
   - For Multiple Choice Questions, provide 4 clear options (A, B, C, D) formatted on separate lines.
3. Visual Placeholders: When a visual question is requested (or question type is identify_picture, label_diagram, draw_color, map_work), insert the exact text "[IMAGE_PLACEHOLDER]" directly below the question text so the app interface knows where to attach the teacher's uploaded image. Set "hasImagePlaceholder": true in the JSON object.
4. Output Structure: Do not generate any conversational filler text. Output only the raw question paper content, organized by sections matching the schema.
5. Marks Integrity: The total marks of all questions generated MUST EXACTLY equal ${effectiveMarks}.
6. For Tutorials: Strictly do NOT include any general instructions (generalInstructions must be []).
7. Footer: Conclude with the centered text "- ALL THE BEST -".


Generate the output in strictly valid JSON conforming to this schema, without code fences or backticks:
{
  "paper": {
    "header": {
      "schoolName": "${schoolName}",
      "board": "${board}",
      "paperType": "${paperType}",
      "examName": "${examName}",
      "subject": "${subject}",
      "grade": "${cleanGrade}",
      "date": "${date}",
      "tutorialNumber": "${tutorialNumber}",
      "timeAllowed": "${timeAllowed}",
      "totalMarks": ${effectiveMarks},
      "academicYear": "2026-2027",
      "generalInstructions": ${isTutorial ? '[]' : '["Read each question carefully.", "All questions are compulsory."]' }
    },
    "sections": [
      {
        "id": "section-a",
        "name": "SECTION A: MULTIPLE CHOICE QUESTIONS",
        "instructions": "Tick (✓) the correct answer from the given options:",
        "totalMarks": 5,
        "questions": [
          {
            "id": "q1",
            "questionNumber": 1,
            "type": "mcq",
            "text": "Question prompt text...",
            "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
            "marks": 1
          }
        ]
      }
    ],
    "markdown": "<center>\\n# ${schoolName}\\n### ${board}\\n</center>\\n\\n| | |\\n|:---|---:|\\n| **Class:** ${cleanGrade} | **Subject:** ${subject} |\\n| **Date:** ${date} | **Tutorial:** No. ${tutorialNumber} |\\n| **Student Name:** ______________________ | **Roll No:** _______ |\\n\\n***\\n\\n<center>### SECTION A: MULTIPLE CHOICE QUESTIONS — [5 MARKS]</center>\\n\\n*Tick (✓) the correct answer from the given options:*\\n\\n**Q1.** ... *[1 Mark]*\\n- A) ...\\n- B) ...\\n\\n***\\n*** END OF ${paperType.toUpperCase()} ***"
  },
  "answerKey": {
    "summary": {
      "schoolName": "${schoolName}",
      "board": "${board}",
      "paperType": "${paperType}",
      "subject": "${subject}",
      "grade": "${cleanGrade}",
      "date": "${date}",
      "tutorialNumber": "${tutorialNumber}",
      "totalMarks": ${effectiveMarks}
    },
    "answers": [
      {
        "questionNumber": 1,
        "sectionName": "SECTION A",
        "questionSnippet": "Question summary",
        "correctOption": "A) ...",
        "modelAnswer": "Complete student-level answer",
        "markingScheme": [
          "1 Mark for correct answer"
        ],
        "marks": 1,
        "keywords": ["keyword"],
        "rubric": "Evaluation rubric for creative / subjective questions"
      }
    ]
  }
}
`;

    let response: any = null;
    let successfulModel = 'gemini-3.8-flash';
    let isFallback = false;

    // Fast attempt: try gemini-3.8-flash with a 3.5s timeout limit
    try {
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('AI generation timeout (3.5s limit)')), 3500)
      );
      const callPromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        },
      });
      const res: any = await Promise.race([callPromise, timeoutPromise]);
      if (res?.text) {
        response = res;
      }
    } catch (genError: any) {
      console.warn('Gemini 3.8 Flash attempt failed or timed out:', genError?.message || genError);
    }

    const rawText = response?.text || '';
    let parsedData: any = null;

    if (rawText) {
      try {
        const cleanJson = rawText.replace(/^```json\s*/, '').replace(/```\s*$/, '').trim();
        parsedData = JSON.parse(cleanJson);
      } catch (parseErr) {
        console.warn('Failed to parse Gemini JSON output, engaging curriculum engine fallback:', rawText);
        parsedData = null;
      }
    }

    // If Gemini models are experiencing high demand (503) or failed, fall back to high-fidelity syllabus template
    if (!parsedData || !parsedData.paper) {
      console.log('Generating syllabus-aligned assessment via Curriculum Engine fallback...');
      parsedData = buildFallbackExam(config);
      successfulModel = 'curriculum-engine-fallback';
      isFallback = true;
    }

    // Ensure header integrity in parsedData
    if (parsedData?.paper?.header) {
      parsedData.paper.header.schoolName = schoolName;
      parsedData.paper.header.board = board;
      parsedData.paper.header.grade = cleanGrade;
      parsedData.paper.header.paperType = paperType;
      parsedData.paper.header.date = date;
      parsedData.paper.header.tutorialNumber = tutorialNumber;
      if (isTutorial) {
        parsedData.paper.header.generalInstructions = [];
      }
    }

    if (parsedData?.answerKey?.summary) {
      parsedData.answerKey.summary.schoolName = schoolName;
      parsedData.answerKey.summary.board = board;
      parsedData.answerKey.summary.grade = cleanGrade;
      parsedData.answerKey.summary.paperType = paperType;
      parsedData.answerKey.summary.date = date;
      parsedData.answerKey.summary.tutorialNumber = tutorialNumber;
      parsedData.answerKey.summary.totalMarks = effectiveMarks;
    }

    res.json({
      ...parsedData,
      isFallback,
      metadata: {
        generatedAt: new Date().toISOString(),
        modelUsed: successfulModel,
      },
    });
  } catch (error: any) {
    console.error('Error generating exam, applying fallback blueprint:', error);
    try {
      const fallbackPayload = buildFallbackExam(req.body || {});
      res.json({
        ...fallbackPayload,
        isFallback: true,
        metadata: {
          generatedAt: new Date().toISOString(),
          modelUsed: 'curriculum-engine-fallback',
        },
      });
    } catch (fbErr: any) {
      res.status(500).json({
        error: fbErr?.message || 'An unexpected error occurred during exam generation.',
      });
    }
  }
});

// Deterministic Curriculum Generator for when upstream AI has temporary demand spikes (503)
function buildFallbackExam(config: any): any {
  const {
    schoolName = 'URMI SCHOOL, SAMA',
    board = 'CBSE',
    paperType = 'Tutorial',
    subject = 'English',
    grade = 'Grade 2',
    date = '20/10/2026',
    tutorialNumber = '1',
    examName = 'Tutorial Assessment 1',
    timeAllowed = '45 Mins',
    totalMarks = 20,
    selectedTopics = [],
    sections = [],
  } = config;

  const cleanGrade = (grade || 'Grade 2').replace(/\s*[A-Z]$/, '').trim();
  const isTutorial = paperType === 'Tutorial';
  const effectiveMarks = isTutorial ? Math.min(20, Number(totalMarks) || 20) : Number(totalMarks) || 20;

  const activeSections = (Array.isArray(sections) ? sections : []).filter(
    (s: any) => s.enabled !== false && Number(s.count) > 0
  );

  const topicsList = Array.isArray(selectedTopics) && selectedTopics.length > 0
    ? selectedTopics
    : [`${subject} Core Syllabus Units`];

  let qNumber = 1;
  const generatedSections: any[] = [];
  const answers: any[] = [];

  const sectionTemplates: Record<string, { instructions: string; questionBuilder: (qIdx: number, marks: number) => { text: string; options?: string[]; ans: string; scheme: string[] } }> = {
    mcq: {
      instructions: 'Tick (✓) the correct answer from the given options:',
      questionBuilder: (i, marks) => ({
        text: `Choose the correct option related to ${topicsList[i % topicsList.length]}:`,
        options: [
          `A) Core standard definition of ${topicsList[i % topicsList.length]}`,
          `B) Alternative observation`,
          `C) Contextual distractor`,
          `D) None of the above`,
        ],
        ans: `A) Core standard definition of ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark for selecting correct option A`],
      }),
    },
    fill_blank: {
      instructions: 'Choose the correct word from the Help Box and fill in the blanks:',
      questionBuilder: (i, marks) => ({
        text: `The primary rule or characteristic of ${topicsList[i % topicsList.length]} is __________.`,
        ans: `${topicsList[i % topicsList.length]} core term`,
        scheme: [`${marks} Mark for accurate key term`],
      }),
    },
    true_false: {
      instructions: 'State whether the following statements are True or False:',
      questionBuilder: (i, marks) => ({
        text: `In ${topicsList[i % topicsList.length]}, the standard rule applies under normal conditions.`,
        ans: 'True',
        scheme: [`${marks} Mark for writing True`],
      }),
    },
    match: {
      instructions: 'Match the terms in Column A with their correct descriptions in Column B:',
      questionBuilder: (i, marks) => ({
        text: `Match the concept of ${topicsList[i % topicsList.length]} with its correct definition.`,
        ans: `Correct matched pair for ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark for accurate matching`],
      }),
    },
    odd_one_out: {
      instructions: 'Identify and circle the odd item from each set:',
      questionBuilder: (i, marks) => ({
        text: `Find the odd item from the group: [Item 1, Item 2, Dissimilar Item, Item 3]`,
        ans: 'Dissimilar Item (does not match category)',
        scheme: [`${marks} Mark for identifying the correct odd term`],
      }),
    },
    identify_picture: {
      instructions: 'Identify the visual object or cue shown below [📷 TEACHER IMAGE]:',
      questionBuilder: (i, marks) => ({
        text: `Identify the visual element shown in the diagram below related to ${topicsList[i % topicsList.length]}: [IMAGE_PLACEHOLDER]`,
        ans: `Illustration representing ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark for correct identification`],
      }),
    },
    label_diagram: {
      instructions: 'Observe the given diagram and label parts A, B, and C [📷 TEACHER IMAGE]:',
      questionBuilder: (i, marks) => ({
        text: `Label the indicated parts in the diagram illustrating ${topicsList[i % topicsList.length]}: [IMAGE_PLACEHOLDER]`,
        ans: `Correct labels: Part A, Part B, Part C for ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark for accurate diagram labeling`],
      }),
    },
    draw_color: {
      instructions: 'Draw, label, and neatly color the given diagram [📷 TEACHER IMAGE]:',
      questionBuilder: (i, marks) => ({
        text: `Draw and color a neat diagram of ${topicsList[i % topicsList.length]}: [IMAGE_PLACEHOLDER]`,
        ans: `Neat, labeled drawing representing ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks / 2} Marks for neat drawing`, `${marks / 2} Marks for correct labeling`],
      }),
    },
    define_term: {
      instructions: 'Define the following terms in 1 to 2 clear sentences:',
      questionBuilder: (i, marks) => ({
        text: `Define "${topicsList[i % topicsList.length]}" in your own words.`,
        ans: `Standard definition of ${topicsList[i % topicsList.length]} with key terminology.`,
        scheme: [`${marks} Mark for complete definition`],
      }),
    },
    give_two_examples: {
      instructions: 'Give two relevant examples for each of the following:',
      questionBuilder: (i, marks) => ({
        text: `Give two common examples of ${topicsList[i % topicsList.length]}.`,
        ans: `Example 1 and Example 2 for ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark (0.5 mark per valid example)`],
      }),
    },
    do_as_directed: {
      instructions: 'Do as directed for each of the following questions:',
      questionBuilder: (i, marks) => ({
        text: `Follow the instruction carefully for ${topicsList[i % topicsList.length]}.`,
        ans: `Accurate application of the rule for ${topicsList[i % topicsList.length]}`,
        scheme: [`${marks} Mark for correct grammatical/mathematical execution`],
      }),
    },
    word_problems: {
      instructions: 'Solve the following word problem showing all calculation steps clearly:',
      questionBuilder: (i, marks) => ({
        text: `A real-life situation involving ${topicsList[i % topicsList.length]}. Calculate the required quantity.`,
        ans: `Step-by-step mathematical working and final answer with units.`,
        scheme: [`${marks - 1} Marks for steps`, `1 Mark for final value and unit`],
      }),
    },
    short: {
      instructions: 'Answer the following questions in 1 to 2 clear sentences:',
      questionBuilder: (i, marks) => ({
        text: `State one important fact or rule about ${topicsList[i % topicsList.length]} and give a brief example.`,
        ans: `Standard definition and example covering ${topicsList[i % topicsList.length]}.`,
        scheme: [`1 Mark for definition`, `${marks - 1} Mark for example`],
      }),
    },
    creative_writing: {
      instructions: 'Observe the visual cue [📷 TEACHER IMAGE] and write 3 to 4 descriptive sentences:',
      questionBuilder: (i, marks) => ({
        text: `Look at the picture below and write 3-4 descriptive sentences related to ${topicsList[0] || 'our lesson'}: [IMAGE_PLACEHOLDER]`,
        ans: 'Descriptive sentences using age-appropriate vocabulary and clear grammar.',
        scheme: ['2 Marks for sentence structure', '2 Marks for thematic relevance'],
      }),
    },
  };

  const sectionsToUse = activeSections.length > 0 ? activeSections : [
    { id: 'mcqs', name: 'SECTION A: MULTIPLE CHOICE QUESTIONS', type: 'mcq', count: 5, marksPerQuestion: 1 },
    { id: 'fill_blanks', name: 'SECTION B: FILL IN THE BLANKS', type: 'fill_blank', count: 5, marksPerQuestion: 1 },
    { id: 'short_ans', name: 'SECTION C: SHORT ANSWER QUESTIONS', type: 'short', count: 3, marksPerQuestion: 2 },
    { id: 'picture_comp', name: 'SECTION D: PICTURE COMPOSITION', type: 'creative_writing', count: 1, marksPerQuestion: 4 },
  ];

  for (let sIdx = 0; sIdx < sectionsToUse.length; sIdx++) {
    const s = sectionsToUse[sIdx];
    const sType = s.type || 'short';
    const sCount = Number(s.count) || 1;
    const sMarks = Number(s.marksPerQuestion) || 1;
    const template = sectionTemplates[sType] || sectionTemplates.short;

    const sQuestions: any[] = [];
    for (let q = 0; q < sCount; q++) {
      const built = template.questionBuilder(q, sMarks);
      const isVisual = Boolean(s.hasImagePlaceholder) || ['identify_picture', 'creative_writing', 'label_diagram'].includes(sType);

      sQuestions.push({
        id: `q-${qNumber}`,
        questionNumber: qNumber,
        type: sType,
        text: built.text,
        options: built.options,
        marks: sMarks,
        hasImagePlaceholder: isVisual,
      });

      answers.push({
        questionNumber: qNumber,
        sectionName: s.name || `Section ${String.fromCharCode(65 + sIdx)}`,
        questionSnippet: built.text.slice(0, 40) + '...',
        correctOption: built.options ? built.options[0] : undefined,
        modelAnswer: built.ans,
        markingScheme: built.scheme,
        marks: sMarks,
      });

      qNumber++;
    }

    generatedSections.push({
      id: `sec-${sIdx + 1}`,
      name: s.name ? s.name.toUpperCase() : `SECTION ${String.fromCharCode(65 + sIdx)}`,
      instructions: s.instructions || template.instructions,
      totalMarks: sCount * sMarks,
      questions: sQuestions,
    });
  }

  return {
    isFallback: true,
    paper: {
      header: {
        schoolName,
        board,
        paperType,
        examName,
        subject,
        grade: cleanGrade,
        date,
        tutorialNumber,
        timeAllowed,
        totalMarks: effectiveMarks,
        academicYear: '2026-2027',
        generalInstructions: isTutorial ? [] : ['Read each question carefully.', 'All questions are compulsory.'],
      },
      sections: generatedSections,
    },
    answerKey: {
      summary: {
        schoolName,
        board,
        paperType,
        subject,
        grade: cleanGrade,
        date,
        tutorialNumber,
        totalMarks: effectiveMarks,
      },
      answers,
    },
  };
}

// Production static assets or Vite middleware mode
const isProd = process.env.NODE_ENV === 'production';

if (isProd) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`URMI SCHOOL, SAMA Assessment Studio server is listening on port ${PORT}`);
});
