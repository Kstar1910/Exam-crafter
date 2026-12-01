import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

/**
 * Downloads a DOM element as a high-quality A4 PDF file using html2canvas-pro and jsPDF.
 * html2canvas-pro supports modern CSS features including oklch(), lab(), and CSS variables.
 */
export async function downloadElementAsPdf(
  elementId: string,
  filename: string,
  onProgress?: (msg: string) => void
): Promise<boolean> {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found for PDF export.`);
    return false;
  }

  // Create an offscreen staging container attached to DOM so computed styles evaluate properly
  const stage = document.createElement('div');
  stage.style.position = 'fixed';
  stage.style.left = '-9999px';
  stage.style.top = '0';
  stage.style.width = '794px'; // standard A4 96 DPI pixel width
  stage.style.backgroundColor = '#ffffff';
  stage.style.zIndex = '-1000';
  document.body.appendChild(stage);

  try {
    if (onProgress) onProgress('Preparing high-resolution A4 document...');

    const cleanFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

    // Clone element to sanitize for PDF renderer without modifying live DOM
    const clone = element.cloneNode(true) as HTMLElement;

    // Apply strict A4 print styles to the clone
    clone.style.width = '794px';
    clone.style.maxWidth = '794px';
    clone.style.margin = '0';
    clone.style.padding = '24px 32px';
    clone.style.backgroundColor = '#ffffff';
    clone.style.color = '#000000';
    clone.style.boxShadow = 'none';
    clone.style.border = 'none';

    // Remove interactive editing controls, buttons, file inputs
    clone.querySelectorAll('button, .no-print, input[type="file"]').forEach((el) => {
      el.remove();
    });

    stage.appendChild(clone);

    if (onProgress) onProgress('Rendering high-DPI canvas (supporting modern CSS & oklch)...');

    // Render using html2canvas-pro which supports oklch() color space
    const canvas = await html2canvas(clone, {
      scale: 2, // 2x scale for 300 DPI print sharpness
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 794,
    });

    if (onProgress) onProgress('Compiling A4 PDF pages...');

    // A4 dimensions in millimeters
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 10;
    const printableWidth = pageWidth - margin * 2; // 190mm
    const printableHeight = pageHeight - margin * 2; // 277mm

    // Calculate height of one A4 page in canvas pixels
    const pxPageHeight = Math.floor((canvas.width * printableHeight) / printableWidth);
    const totalPages = Math.ceil(canvas.height / pxPageHeight);

    for (let i = 0; i < totalPages; i++) {
      if (i > 0) {
        pdf.addPage();
      }

      const sourceY = i * pxPageHeight;
      const sliceHeight = Math.min(pxPageHeight, canvas.height - sourceY);

      // Create an individual slice canvas for this page
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = pxPageHeight;
      const ctx = pageCanvas.getContext('2d');

      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          sourceY,
          canvas.width,
          sliceHeight,
          0,
          0,
          canvas.width,
          sliceHeight
        );
      }

      const pageImgData = pageCanvas.toDataURL('image/jpeg', 0.98);
      const renderHeight = (sliceHeight * printableWidth) / canvas.width;

      pdf.addImage(pageImgData, 'JPEG', margin, margin, printableWidth, renderHeight);
    }

    pdf.save(cleanFilename);

    if (onProgress) onProgress('PDF downloaded successfully!');
    return true;
  } catch (err) {
    console.error('Error generating PDF with html2canvas-pro:', err);
    if (onProgress) onProgress('PDF generator encountered an issue, opening print dialog...');
    printElement(elementId);
    return false;
  } finally {
    // Always clean up the offscreen stage
    stage.remove();
  }
}

/**
 * Triggers printing of a specific DOM element using an isolated hidden iframe
 * with full fallback to window.print().
 */
export function printElement(elementId: string, docTitle?: string): boolean {
  const element = document.getElementById(elementId);

  if (!element) {
    window.print();
    return true;
  }

  try {
    const existingIframe = document.getElementById('print-service-iframe');
    if (existingIframe) {
      existingIframe.remove();
    }

    const iframe = document.createElement('iframe');
    iframe.id = 'print-service-iframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      window.print();
      return true;
    }

    const title = docTitle || 'Urmi School - Assessment Paper';

    const clone = element.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('button, .no-print').forEach((n) => n.remove());

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <title>${title}</title>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
          <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
          <style>
            @page {
              size: A4 portrait;
              margin: 1in;
            }
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            body {
              font-family: 'Times New Roman', Times, serif;
              font-size: 13pt;
              line-height: 1.15;
              color: #000000;
              background: #ffffff;
              margin: 0;
              padding: 0;
              text-align: left;
            }
            p, div, span, li, td, th {
              font-family: 'Times New Roman', Times, serif;
              font-size: 13pt;
              line-height: 1.15;
              color: #000000;
              margin-top: 0;
              margin-bottom: 8pt;
            }
            .paper-container {
              width: 100% !important;
              max-width: 100% !important;
              border: none !important;
              box-shadow: none !important;
              padding: 0 !important;
              margin: 0 !important;
              font-family: 'Times New Roman', Times, serif;
              font-size: 13pt;
              line-height: 1.15;
              color: #000000;
              text-align: left;
            }
            .question-item {
              page-break-inside: avoid;
              break-inside: avoid;
              margin-top: 0;
              margin-bottom: 8pt;
              line-height: 1.15;
            }
            .section-block {
              page-break-inside: avoid;
              break-inside: avoid;
              margin-top: 10pt;
              margin-bottom: 8pt;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              page-break-inside: avoid;
            }
            td, th {
              border: 1px solid #000000;
              padding: 4px 8px;
            }
            img {
              max-width: 100%;
              height: auto;
            }
            .metadata-grid, .metadata-grid * {
              border: none !important;
            }
            .header-divider-line {
              width: 100% !important;
              border-bottom: 1pt solid #000000 !important;
              margin: 8pt 0 10pt 0 !important;
            }
            .no-print {
              display: none !important;
            }
          </style>
        </head>
        <body>
          <div class="paper-container">
            ${clone.innerHTML}
          </div>
        </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch (err) {
        console.warn('Iframe print failed, falling back to window.print():', err);
        window.print();
      } finally {
        setTimeout(() => {
          iframe.remove();
        }, 3000);
      }
    }, 450);

    return true;
  } catch (err) {
    console.warn('printElement failed, executing window.print():', err);
    window.print();
    return true;
  }
}
