import { ExamPaperData, AnswerKeyData } from '../types';

export function formatPaperToPlainText(paper: ExamPaperData, answerKey?: AnswerKeyData): string {
  const lines: string[] = [];
  const isTutorial = paper.header.paperType === 'Tutorial';
  const tutNum = paper.header.tutorialNumber || '1';
  const dateStr = paper.header.date || '20/10/2026';
  // Strictly class/grade only; do not append section letters
  const cleanGrade = paper.header.grade.replace(/\s*[A-Z]$/, '');

  // 1. Center Title and Board Header (Rule 1)
  lines.push('<center>');
  lines.push(`# ${paper.header.schoolName || 'URMI SCHOOL, SAMA'}`);
  lines.push(`### ${paper.header.board || 'CBSE'}`);
  lines.push('</center>\n');

  // 2. Two-Column Metadata Table (Rule 1)
  lines.push('| | |');
  lines.push('|:---|---:|');
  lines.push(`| **Class:** ${cleanGrade} | **Subject:** ${paper.header.subject} |`);
  if (isTutorial) {
    lines.push(`| **Date:** ${dateStr} | **Tutorial:** No. ${tutNum} |`);
  } else {
    lines.push(`| **Date:** ${dateStr} | **Assessment:** ${paper.header.paperType} (Time: ${paper.header.timeAllowed}) |`);
  }
  lines.push('| **Student Name:** ______________________ | **Roll No:** _______ |');
  lines.push('***\n');

  // 3. NO GENERAL INSTRUCTIONS FOR TUTORIALS (Rule 1: CRITICAL)
  if (!isTutorial && paper.header.generalInstructions && paper.header.generalInstructions.length > 0) {
    lines.push('**General Instructions:**');
    paper.header.generalInstructions.forEach((inst, idx) => {
      lines.push(`${idx + 1}. ${inst}`);
    });
    lines.push('\n');
  }

  // 4. Section Headings & Directives Alignment (Rule 2)
  paper.sections.forEach((sec, sIdx) => {
    // Section Heading: Bold, centered text (NO box/card)
    let cleanSecName = (sec.name || '').replace(/\s*[-—–]\s*\[?\d+\s*(?:MARKS?|M)\]?/gi, '').trim();
    cleanSecName = cleanSecName.replace(/\[\d+\s*(?:MARKS?|M)\]/gi, '').trim();
    if (!/^SECTION\s+[A-Z]/i.test(cleanSecName)) {
      const letter = String.fromCharCode(65 + (sIdx % 26));
      cleanSecName = `SECTION ${letter}: ${cleanSecName}`;
    }
    lines.push(`<center>**${cleanSecName.toUpperCase()} – [${sec.totalMarks} MARKS]**</center>\n`);

    // Decoupled Question Directive: Outside header, standard question style (not italicized inside header)
    if (sec.instructions) {
      lines.push(`${sec.instructions}\n`);
    }

    sec.questions.forEach((q) => {
      let promptText = (q.text || '').replace(/\[📷\s*TEACHER:[^\]]+\]/gi, '').trim();
      promptText = promptText.replace(/\[TEACHER:[^\]]+\]/gi, '').trim();
      promptText = promptText.replace(/(\n\s*_{3,})+$/g, '').trim();

      let clues = q.wordClues || '';
      if (!clues) {
        const clueMatch = promptText.match(/(?:Clue\s*words?|Help\s*words?|Help\s*box|Clues?|Keywords?):\s*([^\n]+)/i);
        if (clueMatch) {
          clues = clueMatch[1].trim();
          promptText = promptText.replace(/(?:Clue\s*words?|Help\s*words?|Help\s*box|Clues?|Keywords?):\s*[^\n]+/i, '').trim();
        }
      }

      // 1. Question Number & Prompt Text
      lines.push(`**Q${q.questionNumber}.** ${promptText}  *[${q.marks} Mark${q.marks > 1 ? 's' : ''}]*`);

      // 2. Inserted Image Placeholder Container (Strictly Immediately After Prompt)
      const isVisual =
        q.hasImagePlaceholder ||
        q.type === 'identify_picture' ||
        q.type === 'label_diagram' ||
        q.type === 'creative_writing' ||
        q.type === 'draw_color' ||
        q.type === 'map_work' ||
        Boolean(q.customUploadedImage);

      if (isVisual) {
        lines.push('\n[📷 TEACHER: UPLOAD / INSERT IMAGE HERE]\n');
      }

      // 3. Word Clues / Prompts Box (Strictly Immediately After Image)
      if (clues) {
        lines.push(`*Clue Words / Help Box:* ${clues}\n`);
      }

      if (q.contextPassage) {
        lines.push(`> ${q.contextPassage}\n`);
      }

      // Multiple Choice Options
      if (q.options && q.options.length > 0) {
        q.options.forEach((opt) => {
          lines.push(`- ${opt}`);
        });
      }

      // 4. Student Blank Writing Lines (Strictly After Clues & Prompts)
      if (q.type === 'creative_writing') {
        lines.push('Student Response Writing Lines:');
        lines.push('__________________________________________________________________________');
        lines.push('__________________________________________________________________________');
        lines.push('__________________________________________________________________________');
        lines.push('__________________________________________________________________________');
      } else if (q.type === 'short' || q.type === 'long') {
        lines.push('Writing space:');
        lines.push('__________________________________________________________________________');
        lines.push('__________________________________________________________________________');
      } else if (q.type === 'draw_color') {
        lines.push('[ Student Drawing & Coloring Box ]');
      }

      if (q.internalChoice) {
        lines.push('\n**— OR —**');
        lines.push(`${q.internalChoice.replace(/^OR\s*/i, '')}`);
      }

      lines.push('');
    });
  });

  lines.push('***');
  lines.push(`*** END OF ${paper.header.paperType.toUpperCase()} ***\n`);

  // 5. Answer Key & Marking Scheme (Appended at the end when generating full report)
  if (answerKey && answerKey.answers.length > 0) {
    lines.push('---');
    lines.push("# TEACHER'S ANSWER KEY & RUBRIC\n");
    lines.push(
      `**Subject:** ${answerKey.summary.subject} | **Class:** ${cleanGrade} | **Total Marks:** ${answerKey.summary.totalMarks}\n`
    );

    answerKey.answers.forEach((ans) => {
      lines.push(`**Q${ans.questionNumber} [${ans.sectionName}] — ${ans.marks} Mark${ans.marks > 1 ? 's' : ''}**`);
      if (ans.correctOption) {
        lines.push(`- **Correct Option:** ${ans.correctOption}`);
      }
      lines.push(`- **Model Solution / Answer:** ${ans.modelAnswer}`);

      if (ans.markingScheme && ans.markingScheme.length > 0) {
        lines.push('- **Marking Breakdown:**');
        ans.markingScheme.forEach((step) => {
          lines.push(`  • ${step}`);
        });
      }

      if (ans.rubric) {
        lines.push(`- **Evaluation Rubric:** ${ans.rubric}`);
      }

      if (ans.keywords && ans.keywords.length > 0) {
        lines.push(`- **Keywords:** ${ans.keywords.join(', ')}`);
      }

      lines.push('');
    });
  }

  return lines.join('\n');
}

export function formatAnswerKeyToPlainText(answerKey: AnswerKeyData): string {
  const lines: string[] = [];
  const cleanGrade = answerKey.summary.grade.replace(/\s*[A-Z]$/, '');

  lines.push('<center>');
  lines.push(`# ${answerKey.summary.schoolName || 'URMI SCHOOL, SAMA'}`);
  lines.push(`### ${answerKey.summary.board || 'CBSE'}`);
  lines.push('</center>\n');

  lines.push('---');
  lines.push("# TEACHER'S ANSWER KEY & RUBRIC");
  lines.push(`**Subject:** ${answerKey.summary.subject} | **Class:** ${cleanGrade}`);
  if (answerKey.summary.tutorialNumber) {
    lines.push(
      `**Date:** ${answerKey.summary.date || '20/10/2026'} | **Tutorial:** No. ${answerKey.summary.tutorialNumber} | **Total Marks:** ${answerKey.summary.totalMarks}`
    );
  } else {
    lines.push(
      `**Date:** ${answerKey.summary.date || '20/10/2026'} | **Assessment:** ${answerKey.summary.paperType} | **Total Marks:** ${answerKey.summary.totalMarks}`
    );
  }
  lines.push('------------------------------------------------------------------------\n');

  answerKey.answers.forEach((ans) => {
    lines.push(`Q${ans.questionNumber} [${ans.sectionName}] - ${ans.marks} Mark${ans.marks > 1 ? 's' : ''}`);
    if (ans.questionSnippet) {
      lines.push(`Topic: ${ans.questionSnippet}`);
    }
    if (ans.correctOption) {
      lines.push(`Correct Option: ${ans.correctOption}`);
    }
    lines.push(`Model Answer:\n${ans.modelAnswer}`);

    if (ans.markingScheme && ans.markingScheme.length > 0) {
      lines.push('Marking Scheme:');
      ans.markingScheme.forEach((step) => {
        lines.push(`  • ${step}`);
      });
    }

    if (ans.rubric) {
      lines.push(`Evaluation Rubric:\n  ${ans.rubric}`);
    }

    if (ans.keywords && ans.keywords.length > 0) {
      lines.push(`Key Terms: ${ans.keywords.join(', ')}`);
    }

    lines.push('------------------------------------------------------------------------\n');
  });

  lines.push('*** END OF ANSWER KEY & RUBRIC ***');

  return lines.join('\n');
}
