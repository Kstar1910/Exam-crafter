import { GeneratedExamPayload } from '../types';

export const INITIAL_EXAM_PAYLOAD: GeneratedExamPayload = {
  paper: {
    header: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      paperType: 'Tutorial',
      examName: 'Tutorial Assessment 1',
      subject: 'English',
      grade: 'Grade 2',
      date: '20/10/2026',
      tutorialNumber: '1',
      timeAllowed: '45 Mins',
      totalMarks: 20,
      academicYear: '2026-2027',
      // NO GENERAL INSTRUCTIONS FOR TUTORIALS (Rule 1: CRITICAL)
      generalInstructions: [],
    },
    sections: [
      {
        id: 'sec-a',
        name: 'SECTION A: MULTIPLE CHOICE QUESTIONS',
        instructions: 'Tick (✓) the correct answer from the given options:',
        totalMarks: 5,
        questions: [
          {
            id: 'q1',
            questionNumber: 1,
            type: 'mcq',
            text: 'What did the little child wonder about his teacher in the poem "First Day at School"?',
            options: [
              'A) If she will look like Mom or Gran',
              'B) If she will give him lots of candy',
              'C) If she will sing songs all day',
              'D) If she will play with his puppy',
            ],
            marks: 1,
          },
          {
            id: 'q2',
            questionNumber: 2,
            type: 'mcq',
            text: 'Who was Smiley in the chapter "Haldi\'s Adventure"?',
            options: [
              'A) A playful puppy',
              'B) A giraffe wearing big glasses',
              'C) A little bird in a tree',
              'D) Haldi\'s best school friend',
            ],
            marks: 1,
          },
          {
            id: 'q3',
            questionNumber: 3,
            type: 'mcq',
            text: 'Identify the naming word (Noun) that names a place:',
            options: [
              'A) Jump',
              'B) School',
              'C) Yellow',
              'D) Sweetly',
            ],
            marks: 1,
          },
          {
            id: 'q4',
            questionNumber: 4,
            type: 'mcq',
            text: 'Choose the correct opposite word for "Happy":',
            options: [
              'A) Sad',
              'B) Tall',
              'C) Clean',
              'D) Warm',
            ],
            marks: 1,
          },
          {
            id: 'q5',
            questionNumber: 5,
            type: 'mcq',
            text: 'Choose the correct punctuation mark for the sentence: "Where is my English book"',
            options: [
              'A) Full Stop (.)',
              'B) Question Mark (?)',
              'C) Exclamation Mark (!)',
              'D) Comma (,)',
            ],
            marks: 1,
          },
        ],
      },
      {
        id: 'sec-b',
        name: 'SECTION B: FILL IN THE BLANKS',
        instructions: 'Choose the correct word from the Help Box and fill in the blanks:',
        totalMarks: 5,
        questions: [
          {
            id: 'q6',
            questionNumber: 6,
            type: 'fill_blank',
            text: '[Help Box: glasses, giraffe, puppy, school, flowers]\n\nSmiley held a big book in his hand and wore big ________.',
            marks: 1,
          },
          {
            id: 'q7',
            questionNumber: 7,
            type: 'fill_blank',
            text: 'The child wondered if his ________ would miss him at home.',
            marks: 1,
          },
          {
            id: 'q8',
            questionNumber: 8,
            type: 'fill_blank',
            text: 'Haldi climbed on the back of the friendly ________ to reach school.',
            marks: 1,
          },
          {
            id: 'q9',
            questionNumber: 9,
            type: 'fill_blank',
            text: 'A park has green grass and pretty ________.',
            marks: 1,
          },
          {
            id: 'q10',
            questionNumber: 10,
            type: 'fill_blank',
            text: 'Children go to ________ every morning to study and play.',
            marks: 1,
          },
        ],
      },
      {
        id: 'sec-c',
        name: 'SECTION C: SHORT ANSWER QUESTIONS',
        instructions: 'Answer each question in 1–2 complete sentences:',
        totalMarks: 6,
        questions: [
          {
            id: 'q11',
            questionNumber: 11,
            type: 'short',
            text: 'Why did Haldi stare at Smiley the giraffe?',
            marks: 2,
          },
          {
            id: 'q12',
            questionNumber: 12,
            type: 'short',
            text: 'Circle the two naming words (nouns) in the sentence: "Rohan played with his ball in the garden."',
            marks: 2,
          },
          {
            id: 'q13',
            questionNumber: 13,
            type: 'short',
            text: 'Write the opposite words for: (a) Big — ________  (b) Come — ________',
            marks: 2,
          },
        ],
      },
      {
        id: 'sec-d',
        name: 'SECTION D: PICTURE COMPOSITION',
        instructions: 'Observe the visual clues and write 3 complete sentences about "My School":',
        totalMarks: 4,
        questions: [
          {
            id: 'q14',
            questionNumber: 14,
            type: 'creative_writing',
            hasImagePlaceholder: true,
            text: 'Look at the school building illustration below and write three descriptive sentences about your school using the clue words provided:',
            wordClues: 'teachers • playground • books',
            marks: 4,
          },
        ],
      },
    ],
    markdown: `<center>
# URMI SCHOOL, SAMA
### CBSE
</center>

| | |
|:---|---:|
| **Class:** Grade 2 | **Subject:** English |
| **Date:** 20/10/2026 | **Tutorial:** No. 1 |
| **Student Name:** ______________________ | **Roll No:** _______ |

***

<center>**SECTION A: MULTIPLE CHOICE QUESTIONS – [5 MARKS]**</center>

Tick (✓) the correct answer from the given options:

**Q1.** What did the little child wonder about his teacher in the poem "First Day at School"?  *[1 Mark]*
- A) If she will look like Mom or Gran
- B) If she will give him lots of candy
- C) If she will sing songs all day
- D) If she will play with his puppy

**Q2.** Who was Smiley in the chapter "Haldi's Adventure"?  *[1 Mark]*
- A) A playful puppy
- B) A giraffe wearing big glasses
- C) A little bird in a tree
- D) Haldi's best school friend

**Q3.** Identify the naming word (Noun) that names a place:  *[1 Mark]*
- A) Jump
- B) School
- C) Yellow
- D) Sweetly

**Q4.** Choose the correct opposite word for "Happy":  *[1 Mark]*
- A) Sad
- B) Tall
- C) Clean
- D) Warm

**Q5.** Choose the correct punctuation mark for the sentence: "Where is my English book"  *[1 Mark]*
- A) Full Stop (.)
- B) Question Mark (?)
- C) Exclamation Mark (!)
- D) Comma (,)

<center>**SECTION B: FILL IN THE BLANKS – [5 MARKS]**</center>

Choose the correct word from the Help Box and fill in the blanks:

**Q6.** [Help Box: glasses, giraffe, puppy, school, flowers]
Smiley held a big book in his hand and wore big ________.  *[1 Mark]*

**Q7.** The child wondered if his ________ would miss him at home.  *[1 Mark]*

**Q8.** Haldi climbed on the back of the friendly ________ to reach school.  *[1 Mark]*

**Q9.** A park has green grass and pretty ________.  *[1 Mark]*

**Q10.** Children go to ________ every morning to study and play.  *[1 Mark]*

<center>**SECTION C: SHORT ANSWER QUESTIONS – [6 MARKS]**</center>

Answer each question in 1–2 complete sentences:

**Q11.** Why did Haldi stare at Smiley the giraffe?  *[2 Marks]*
Writing space:
__________________________________________________________________________
__________________________________________________________________________

**Q12.** Circle the two naming words (nouns) in the sentence: "Rohan played with his ball in the garden."  *[2 Marks]*
Writing space:
__________________________________________________________________________
__________________________________________________________________________

**Q13.** Write the opposite words for: (a) Big — ________  (b) Come — ________  *[2 Marks]*
Writing space:
__________________________________________________________________________
__________________________________________________________________________

<center>**SECTION D: PICTURE COMPOSITION – [4 MARKS]**</center>

Observe the visual clues and write 3 complete sentences about "My School":

**Q14.** Look at the school building illustration below and write three descriptive sentences about your school using the clue words provided.  *[4 Marks]*

[📷 TEACHER: UPLOAD / INSERT IMAGE HERE]

*Clue Words / Help Box:* teachers • playground • books

Student Response Writing Lines:
__________________________________________________________________________
__________________________________________________________________________
__________________________________________________________________________
__________________________________________________________________________

***
*** END OF TUTORIAL ***
`,
  },
  answerKey: {
    summary: {
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      paperType: 'Tutorial',
      subject: 'English',
      grade: 'Grade 2',
      date: '20/10/2026',
      tutorialNumber: '1',
      totalMarks: 20,
    },
    answers: [
      {
        questionNumber: 1,
        sectionName: 'Section A',
        questionSnippet: 'Child wondering about teacher in First Day at School',
        correctOption: 'A) If she will look like Mom or Gran',
        modelAnswer: 'A) If she will look like Mom or Gran',
        markingScheme: ['1 Mark for selecting option A'],
        marks: 1,
        keywords: ['Mom', 'Gran', 'teacher'],
      },
      {
        questionNumber: 2,
        sectionName: 'Section A',
        questionSnippet: 'Identity of Smiley in Haldis Adventure',
        correctOption: 'B) A giraffe wearing big glasses',
        modelAnswer: 'B) A giraffe wearing big glasses',
        markingScheme: ['1 Mark for selecting option B'],
        marks: 1,
        keywords: ['giraffe', 'glasses'],
      },
      {
        questionNumber: 3,
        sectionName: 'Section A',
        questionSnippet: 'Identify naming word for a place',
        correctOption: 'B) School',
        modelAnswer: 'B) School (School is a naming word denoting a place)',
        markingScheme: ['1 Mark for identifying School as a place noun'],
        marks: 1,
        keywords: ['School', 'place', 'noun'],
      },
      {
        questionNumber: 4,
        sectionName: 'Section A',
        questionSnippet: 'Opposite word of Happy',
        correctOption: 'A) Sad',
        modelAnswer: 'A) Sad',
        markingScheme: ['1 Mark for selecting Sad'],
        marks: 1,
        keywords: ['Sad'],
      },
      {
        questionNumber: 5,
        sectionName: 'Section A',
        questionSnippet: 'Punctuation for questioning sentence',
        correctOption: 'B) Question Mark (?)',
        modelAnswer: 'B) Question Mark (?) because the sentence asks a question starting with "Where".',
        markingScheme: ['1 Mark for selecting Question Mark'],
        marks: 1,
        keywords: ['Question Mark'],
      },
      {
        questionNumber: 6,
        sectionName: 'Section B',
        questionSnippet: 'Smiley wore big glasses',
        correctOption: 'glasses',
        modelAnswer: 'glasses',
        markingScheme: ['1 Mark for writing "glasses" accurately'],
        marks: 1,
        keywords: ['glasses'],
      },
      {
        questionNumber: 7,
        sectionName: 'Section B',
        questionSnippet: 'Puppy would miss the child',
        correctOption: 'puppy',
        modelAnswer: 'puppy',
        markingScheme: ['1 Mark for writing "puppy"'],
        marks: 1,
        keywords: ['puppy'],
      },
      {
        questionNumber: 8,
        sectionName: 'Section B',
        questionSnippet: 'Haldi climbed on giraffe back',
        correctOption: 'giraffe',
        modelAnswer: 'giraffe',
        markingScheme: ['1 Mark for writing "giraffe"'],
        marks: 1,
        keywords: ['giraffe'],
      },
      {
        questionNumber: 9,
        sectionName: 'Section B',
        questionSnippet: 'Park has flowers',
        correctOption: 'flowers',
        modelAnswer: 'flowers',
        markingScheme: ['1 Mark for writing "flowers"'],
        marks: 1,
        keywords: ['flowers'],
      },
      {
        questionNumber: 10,
        sectionName: 'Section B',
        questionSnippet: 'Children go to school',
        correctOption: 'school',
        modelAnswer: 'school',
        markingScheme: ['1 Mark for writing "school"'],
        marks: 1,
        keywords: ['school'],
      },
      {
        questionNumber: 11,
        sectionName: 'Section C',
        questionSnippet: 'Why Haldi stared at Smiley',
        modelAnswer: 'Haldi stared at Smiley because she had never seen a giraffe wearing big glasses and holding a book before.',
        markingScheme: [
          '1 Mark for mentioning never seeing such a giraffe before',
          '1 Mark for mentioning glasses and holding a book',
        ],
        marks: 2,
        keywords: ['stared', 'glasses', 'never seen before'],
      },
      {
        questionNumber: 12,
        sectionName: 'Section C',
        questionSnippet: 'Naming words identification',
        modelAnswer: 'Any two of: Rohan (person), ball (thing), garden (place).',
        markingScheme: ['1 Mark for each correct naming word identified (up to 2 Marks)'],
        marks: 2,
        keywords: ['Rohan', 'ball', 'garden'],
      },
      {
        questionNumber: 13,
        sectionName: 'Section C',
        questionSnippet: 'Opposites of Big and Come',
        modelAnswer: '(a) Big — Small  |  (b) Come — Go',
        markingScheme: ['1 Mark for "Small"', '1 Mark for "Go"'],
        marks: 2,
        keywords: ['Small', 'Go'],
      },
      {
        questionNumber: 14,
        sectionName: 'Section D',
        questionSnippet: 'Picture Composition: My School',
        modelAnswer: 'Sample acceptable sentences:\n1. My school name is Urmi School, Sama and it has a beautiful building.\n2. Our teachers teach us with love and patience.\n3. We have a large playground to play games and read story books in the library.',
        markingScheme: [
          '1 Mark for sentence structure and capitalization',
          '1 Mark for correct usage of provided clue words (teachers, playground, books)',
          '1 Mark for punctuation (full stops, commas)',
          '1 Mark for relevance to "My School"',
        ],
        rubric: 'Award full 4 marks for 3 grammatically coherent sentences using clue words. Deduct 0.5 for repeated spelling or punctuation errors.',
        marks: 4,
        keywords: ['teachers', 'playground', 'books', 'school'],
      },
    ],
  },
  metadata: {
    generatedAt: new Date().toISOString(),
    modelUsed: 'gemini-3.8-flash',
  },
};
