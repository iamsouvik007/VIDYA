import type { ResumeDocument } from '../../types/resume';

/**
 * Exports the rendered A4 HTML `.resume-paper` node via an isolated print iframe
 * so dark application UI chrome, scrollbars, and editor controls never leak into the PDF.
 */
export async function printResumeAsPdf(
  paperElement: HTMLElement | null,
  documentTitle: string
): Promise<void> {
  if (!paperElement) {
    throw new Error('Resume preview surface is not ready for export.');
  }

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentDocument ?? iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    iframe.remove();
    throw new Error('Unable to initialize PDF print frame.');
  }

  // Clone stylesheets so fonts & Tailwind utilities match the live preview faithfully
  const styleNodes = Array.from(
    document.querySelectorAll('link[rel="stylesheet"], style')
  )
    .map((node) => node.outerHTML)
    .join('\n');

  const safeTitle = (documentTitle || 'VIDYA-Resume').replace(/[<>:"/\\|?*]+/g, '-');

  iframeDoc.open();
  iframeDoc.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${safeTitle}</title>
  ${styleNodes}
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 14mm;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background: #FFFFFF !important;
      color: #111827 !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .resume-paper {
      width: 100% !important;
      min-height: auto !important;
      margin: 0 !important;
      padding: 0 !important;
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      background: #FFFFFF !important;
    }
    .resume-section-block {
      break-inside: auto;
    }
    .resume-entry-block {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .resume-heading {
      break-after: avoid;
      page-break-after: avoid;
    }
  </style>
</head>
<body>
  ${paperElement.outerHTML}
</body>
</html>`);
  iframeDoc.close();

  // Wait briefly for fonts & blob images inside iframe
  const waitImages = Array.from(iframeDoc.querySelectorAll('img')).map(
    (img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((res) => {
            img.onload = () => res();
            img.onerror = () => res();
          })
  );
  await Promise.all(waitImages);
  await new Promise((r) => window.setTimeout(r, 180));

  iframe.contentWindow.focus();
  iframe.contentWindow.print();

  window.setTimeout(() => {
    iframe.remove();
  }, 1500);
}

/** Exports structured JSON backup (excluding binary blobs) */
export function exportResumeAsJson(resume: ResumeDocument): void {
  const safeClone = {
    ...resume,
    profileImage: undefined,
    sourceDocument: resume.sourceDocument
      ? {
          fileName: resume.sourceDocument.fileName,
          pageCount: resume.sourceDocument.pageCount,
          parseStatus: resume.sourceDocument.parseStatus,
          uploadedAt: resume.sourceDocument.uploadedAt,
        }
      : undefined,
  };
  const blob = new Blob([JSON.stringify(safeClone, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${resume.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'resume'}.vidya-resume.json`;
  a.click();
  URL.revokeObjectURL(url);
}
