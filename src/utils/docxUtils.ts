import {
  Document,
  Paragraph,
  TextRun,
  ImageRun,
  Table,
  TableRow,
  TableCell,
  AlignmentType,
  WidthType,
  BorderStyle,
  Packer,
  PageOrientation,
  TabStopType,
  TabStopPosition,
} from 'docx';
import { ExamPaperData, QuestionItem } from '../types';

/**
 * Converts a base64 or URL image into an ArrayBuffer / Uint8Array for docx ImageRun
 */
async function fetchImageBuffer(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const arrayBuffer = await res.arrayBuffer();
    return new Uint8Array(arrayBuffer);
  } catch (err) {
    console.warn('Failed to fetch image for docx export:', err);
    return null;
  }
}

/**
 * Formats date string to DD/MM/YYYY
 */
function formatDateToDDMMYYYY(val?: string): string {
  if (!val) {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }
  if (/^\d{2}[\/\-]\d{2}[\/\-]\d{4}$/.test(val)) {
    return val.replace(/-/g, '/');
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(val)) {
    const [y, m, d] = val.split('T')[0].split('-');
    return `${d}/${m}/${y}`;
  }
  return val;
}

/**
 * Calculates dynamic paper type title (e.g., TUTORIAL ASSESSMENT 1)
 */
function getDynamicPaperTypeTitle(header: ExamPaperData['header']): string {
  if (header.examName && header.examName.trim()) {
    return header.examName.toUpperCase();
  }
  const type = header.paperType || 'Assessment';
  if (type === 'Tutorial') {
    return `TUTORIAL ASSESSMENT ${header.tutorialNumber || '1'}`;
  }
  if (type === 'Worksheet') {
    return `WORKSHEET ${header.tutorialNumber || '1'}`;
  }
  return type.toUpperCase();
}

/**
 * Downloads the Assessment Paper as a Microsoft Word (.docx) file
 * Strict Formatting:
 * • Page Size & Orientation: A4, Portrait
 * • Margins: Exactly 1 inch (1440 twips) on all four sides
 * • Font: Times New Roman, 13 points (size: 26 in half-points)
 * • Line Spacing: 1.15 lines (line: 276)
 * • Paragraph Spacing: 0 points before, 8 points after (after: 160 twips)
 * • Color: Solid Black (000000)
 * • Header: Top Left BRG Group logo, Top Center URMI SCHOOL SAMA logo
 * • Below logos: "CBSE 2026-27" (Center-aligned, Bold, 13pt)
 * • Metadata Grid: 4-row layout with Class, Subject, Max Marks, Date, Dynamic Title, Student Name, Roll No
 * • Questions: Sequential Q1..Qn with Marks [X] aligned to the far right
 * • Footer: "- ALL THE BEST -" centered bold
 */
export async function downloadPaperAsDocx(
  paper: ExamPaperData,
  filename: string,
  onProgress?: (msg: string) => void
): Promise<boolean> {
  try {
    if (onProgress) onProgress('Preparing Word (.docx) document in Times New Roman 13pt (A4 Portrait, 1.15 lines)...');

    // Fetch header logos
    const brgLogoUrl = '/assets/images/brg_group_logo.png';
    const urmiLogoUrl = '/assets/images/urmi_school_sama_logo.png';
    const [brgBuffer, urmiBuffer] = await Promise.all([
      fetchImageBuffer(brgLogoUrl),
      fetchImageBuffer(urmiLogoUrl),
    ]);

    const children: (Paragraph | Table)[] = [];

    // 1. HEADER LOGOS ROW:
    // Top Left: BRG Group Logo | Top Center: URMI SCHOOL SAMA Logo
    const headerCells: TableCell[] = [];

    // Left Cell: BRG Group Logo
    headerCells.push(
      new TableCell({
        width: { size: 30, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 0, line: 276 },
            children: brgBuffer
              ? [
                  new ImageRun({
                    data: brgBuffer,
                    transformation: {
                      width: 105,
                      height: 58,
                    },
                    type: 'png',
                  }),
                ]
              : [
                  new TextRun({
                    text: 'BRG GROUP',
                    bold: true,
                    font: 'Times New Roman',
                    size: 26,
                    color: '000000',
                  }),
                ],
          }),
        ],
      })
    );

    // Center Cell: URMI SCHOOL SAMA Logo
    headerCells.push(
      new TableCell({
        width: { size: 45, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 0, after: 0, line: 276 },
            children: urmiBuffer
              ? [
                  new ImageRun({
                    data: urmiBuffer,
                    transformation: {
                      width: 260,
                      height: 38,
                    },
                    type: 'png',
                  }),
                ]
              : [
                  new TextRun({
                    text: 'URMI SCHOOL SAMA',
                    bold: true,
                    font: 'Times New Roman',
                    size: 26,
                    color: '000000',
                  }),
                ],
          }),
        ],
      })
    );

    // Right Cell: Empty for symmetric centering
    headerCells.push(
      new TableCell({
        width: { size: 25, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
        },
        children: [
          new Paragraph({
            spacing: { before: 0, after: 0, line: 276 },
            children: [],
          }),
        ],
      })
    );

    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
          insideHorizontal: { style: BorderStyle.NONE },
          insideVertical: { style: BorderStyle.NONE },
        },
        rows: [
          new TableRow({
            children: headerCells,
          }),
        ],
      })
    );

    // 2. METADATA GRID LAYOUT (Invisible Borderless Grid & Single-Line Center):
    // Column Proportions: 25% (Left), 50% (Center), 25% (Right)
    // Row 1: [Left] Class: Grade X | [Center, Bold] CBSE 2026-27 | [Right] Subject: [Subject Name]
    // Row 2: [Left] Max Marks: XX | [Center, Bold] [Dynamic Paper Type] | [Right] Date: DD/MM/YYYY
    // Row 3: [Left] Student Name: _________________ | [Right] Roll No: _______
    const cleanGrade = paper.header.grade.replace(/\s*[A-Z]$/, '');
    const dateFormatted = formatDateToDDMMYYYY(paper.header.date);
    const dynamicTitle = getDynamicPaperTypeTitle(paper.header);

    const noneBorder = { style: BorderStyle.NONE };

    const metaGridTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: noneBorder,
        bottom: noneBorder,
        left: noneBorder,
        right: noneBorder,
        insideHorizontal: noneBorder,
        insideVertical: noneBorder,
      },
      rows: [
        // Row 1: Class [25%] | CBSE 2026-27 [50%, Bold] | Subject [25%]
        new TableRow({
          children: [
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: `Class: ${cleanGrade}`,
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: 'CBSE 2026-27',
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: `Subject: ${paper.header.subject}`,
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        // Row 2: Max Marks [25%] | Dynamic Paper Type [50%, Bold] | Date [25%]
        new TableRow({
          children: [
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: `Max Marks: ${paper.header.totalMarks}`,
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: dynamicTitle,
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: `Date: ${dateFormatted}`,
                      font: 'Times New Roman',
                      size: 26,
                      bold: true,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        // Row 3: Student Name (Left) | Roll No (Right)
        new TableRow({
          children: [
            new TableCell({
              columnSpan: 2,
              width: { size: 75, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: 'Student Name: _________________',
                      font: 'Times New Roman',
                      size: 26,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 25, type: WidthType.PERCENTAGE },
              borders: { top: noneBorder, bottom: noneBorder, left: noneBorder, right: noneBorder },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 30, after: 30, line: 276 },
                  children: [
                    new TextRun({
                      text: 'Roll No: _______',
                      font: 'Times New Roman',
                      size: 26,
                      color: '000000',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });

    children.push(metaGridTable);

    // 3. Header Divider Line: Single, solid black horizontal line (1pt thickness = size: 8 in docx eighths of a pt)
    children.push(
      new Paragraph({
        spacing: { before: 60, after: 160, line: 276 },
        border: {
          bottom: {
            color: '000000',
            space: 1,
            style: BorderStyle.SINGLE,
            size: 8, // 1pt thickness
          },
        },
      })
    );

    // 4. General Instructions if available
    if (paper.header.generalInstructions && paper.header.generalInstructions.length > 0) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { before: 0, after: 80, line: 276 },
          children: [
            new TextRun({
              text: 'General Instructions:',
              bold: true,
              font: 'Times New Roman',
              size: 26,
              color: '000000',
            }),
          ],
        })
      );

      paper.header.generalInstructions.forEach((ins) => {
        children.push(
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 80, line: 276 },
            bullet: { level: 0 },
            children: [
              new TextRun({
                text: ins,
                font: 'Times New Roman',
                size: 26,
                color: '000000',
              }),
            ],
          })
        );
      });

      children.push(
        new Paragraph({
          spacing: { before: 0, after: 160, line: 276 },
          children: [],
        })
      );
    }

    // 5. Sections and Questions
    for (let sIdx = 0; sIdx < paper.sections.length; sIdx++) {
      const section = paper.sections[sIdx];

      // Section Header: Centered, Bold, Times New Roman 13pt
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 160, after: 80, line: 276 },
          children: [
            new TextRun({
              text: `${section.name.toUpperCase()}  –  [${section.totalMarks} MARKS]`,
              bold: true,
              font: 'Times New Roman',
              size: 26, // 13pt
              color: '000000',
            }),
          ],
        })
      );

      // Section Instructions / Directives: Left-aligned, Italic
      if (section.instructions) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.LEFT,
            spacing: { before: 0, after: 120, line: 276 },
            children: [
              new TextRun({
                text: section.instructions,
                italics: true,
                font: 'Times New Roman',
                size: 26,
                color: '000000',
              }),
            ],
          })
        );
      }

      // Questions in Section
      for (let qIdx = 0; qIdx < section.questions.length; qIdx++) {
        const q: QuestionItem = section.questions[qIdx];
        const isVisual =
          Boolean(q.hasImagePlaceholder) ||
          Boolean(q.customUploadedImage) ||
          (q.text || '').includes('[IMAGE_PLACEHOLDER]');

        // Clean prompt text removing raw [IMAGE_PLACEHOLDER] tag from the sentence string
        const cleanPrompt = (q.text || '').replace(/\[IMAGE_PLACEHOLDER\]/gi, '').trim();

        // Sequential Question Number (Q1, Q2, Q3...) with Marks on far right [X]
        // Printable width: 9026 twips (11906 page width - 2880 margins)
        children.push(
          new Paragraph({
            alignment: AlignmentType.LEFT,
            tabStops: [
              {
                type: TabStopType.RIGHT,
                position: TabStopPosition.MAX,
              },
            ],
            spacing: { before: 0, after: 160, line: 276 }, // 0pt before, 8pt after (160 twips), 1.15 lines
            children: [
              new TextRun({
                text: `Q${q.questionNumber}. `,
                bold: true,
                font: 'Times New Roman',
                size: 26,
                color: '000000',
              }),
              new TextRun({
                text: cleanPrompt,
                font: 'Times New Roman',
                size: 26,
                color: '000000',
              }),
              new TextRun({
                text: `\t[${q.marks}]`,
                bold: true,
                font: 'Times New Roman',
                size: 26,
                color: '000000',
              }),
            ],
          })
        );

        // Visual Placeholder / Inserted Image directly below question text
        if (isVisual) {
          if (q.customUploadedImage) {
            const qImgBuffer = await fetchImageBuffer(q.customUploadedImage);
            if (qImgBuffer) {
              children.push(
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 0, after: 160, line: 276 },
                  children: [
                    new ImageRun({
                      data: qImgBuffer,
                      transformation: {
                        width: 280,
                        height: 180,
                      },
                      type: 'png',
                    }),
                  ],
                })
              );
            }
          } else {
            // Rule: Insert exact text "[IMAGE_PLACEHOLDER]" directly below question text
            children.push(
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 160, line: 276 },
                children: [
                  new TextRun({
                    text: '[IMAGE_PLACEHOLDER]',
                    bold: true,
                    italics: true,
                    font: 'Times New Roman',
                    size: 24, // 12pt
                    color: '555555',
                  }),
                ],
              })
            );
          }
        }

        // Multiple Choice Questions: 4 clear options (A, B, C, D) formatted on separate lines
        if (q.options && q.options.length > 0) {
          for (const opt of q.options) {
            children.push(
              new Paragraph({
                alignment: AlignmentType.LEFT,
                spacing: { before: 0, after: 80, line: 276 }, // 1.15 line spacing, 80 twips after
                indent: { left: 360 }, // 0.25 inch indent
                children: [
                  new TextRun({
                    text: opt,
                    font: 'Times New Roman',
                    size: 26,
                    color: '000000',
                  }),
                ],
              })
            );
          }
        }

        // Blank lines for writing questions if short/long answer
        if (q.type === 'short' || q.type === 'give_reasons' || q.type === 'long') {
          children.push(
            new Paragraph({
              alignment: AlignmentType.LEFT,
              spacing: { before: 0, after: 160, line: 276 },
              indent: { left: 360 },
              children: [
                new TextRun({
                  text: 'Ans: ____________________________________________________________________',
                  font: 'Times New Roman',
                  size: 26,
                  color: '000000',
                }),
              ],
            })
          );
        }
      }
    }

    // 6. Footer: Centered "- ALL THE BEST -" in bold 13pt
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 120, line: 276 },
        children: [
          new TextRun({
            text: '- ALL THE BEST -',
            bold: true,
            font: 'Times New Roman',
            size: 26, // 13pt
            color: '000000',
          }),
        ],
      })
    );

    // Build Word Document: A4, Portrait, 1-inch margins (1440 twips) on all four sides
    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              size: {
                width: 11906, // A4 Portrait width in twips
                height: 16838, // A4 Portrait height in twips
                orientation: PageOrientation.PORTRAIT,
              },
              margin: {
                top: 1440, // 1 inch
                right: 1440,
                bottom: 1440,
                left: 1440,
              },
            },
          },
          children,
        },
      ],
    });

    if (onProgress) onProgress('Compiling .docx file binary...');
    const blob = await Packer.toBlob(doc);

    // Trigger browser download
    const cleanFilename = filename.endsWith('.docx') ? filename : `${filename}.docx`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = cleanFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (onProgress) onProgress('Word file (.docx) downloaded successfully!');
    return true;
  } catch (err) {
    console.error('Error generating docx file:', err);
    if (onProgress) onProgress('Failed to generate Word document.');
    return false;
  }
}
