import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  spacingAfter?: number;
}

/**
 * Generates a valid single-page placeholder PDF containing only verified profile information.
 * Replace this download trigger with a direct link to `/resume.pdf` once a final PDF is added to `public/`.
 */
export function downloadPlaceholderResumePdf(): void {
  const lines: PdfLine[] = [
    { text: PROFILE.name, size: 18, bold: true, spacingAfter: 18 },
    { text: PROFILE.title, size: 11, bold: false, spacingAfter: 14 },
    {
      text: `Email: ${PROFILE.contact.email}  |  Location: ${PROFILE.contact.location}`,
      size: 9.5,
      spacingAfter: 12,
    },
    { text: `LinkedIn: ${PROFILE.contact.linkedin}`, size: 9, spacingAfter: 12 },
    { text: `GitHub: ${PROFILE.contact.github}`, size: 9, spacingAfter: 20 },

    { text: 'ABOUT', size: 11.5, bold: true, spacingAfter: 14 },
    {
      text: 'Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning',
      size: 9.5,
      spacingAfter: 12,
    },
    {
      text: 'at REVA University. Passionate about technology, programming, and building practical solutions.',
      size: 9.5,
      spacingAfter: 18,
    },

    { text: 'EDUCATION', size: 11.5, bold: true, spacingAfter: 14 },
    ...EDUCATION.map((edu) => ({
      text: `${edu.degree} - ${edu.institution}, ${edu.location}`,
      size: 9.5,
      spacingAfter: 14,
    })),
    { text: '', size: 8, spacingAfter: 6 },

    { text: 'TECHNICAL SKILLS', size: 11.5, bold: true, spacingAfter: 14 },
    {
      text: SKILLS.map((skill) => skill.name).join('  |  '),
      size: 9.5,
      spacingAfter: 18,
    },

    { text: 'PROJECTS', size: 11.5, bold: true, spacingAfter: 14 },
    ...PROJECTS.map((project) => ({
      text: `${project.title} - ${project.shortDescription} (${project.technologies.join(', ')})`,
      size: 9.2,
      spacingAfter: 14,
    })),
    { text: '', size: 8, spacingAfter: 6 },

    { text: 'ACHIEVEMENTS & CERTIFICATIONS', size: 11.5, bold: true, spacingAfter: 14 },
    {
      text: 'Neural City - Arambh Hackathon Participation Certificate',
      size: 9.5,
      spacingAfter: 24,
    },
    {
      text: '[Placeholder Resume Document - Replace with final PDF when available]',
      size: 8.5,
      spacingAfter: 12,
    },
  ];

  let y = 760;
  const commands: string[] = ['BT'];
  for (const line of lines) {
    if (line.text) {
      const fontKey = line.bold ? '/F2' : '/F1';
      commands.push(`${fontKey} ${line.size} Tf`);
      commands.push(`1 0 0 1 48 ${y} Tm`);
      commands.push(`(${escapePdfText(line.text)}) Tj`);
    }
    y -= line.spacingAfter ?? 14;
  }
  commands.push('ET');

  const streamContent = commands.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = PROFILE.resume.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
