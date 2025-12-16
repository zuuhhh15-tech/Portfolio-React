import fs from 'fs/promises';
import { Document, Packer, Paragraph, TextRun } from 'docx';

async function mdToDocx() {
  const md = await fs.readFile('START.md', 'utf-8');
  const lines = md.split(/\r?\n/);

  const doc = new Document();
  const children = [];

  for (let line of lines) {
    if (!line) {
      children.push(new Paragraph(''));
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      children.push(
        new Paragraph({
          children: [new TextRun({ text: hMatch[2], bold: true })],
          heading: level === 1 ? 'Heading1' : level === 2 ? 'Heading2' : undefined,
        })
      );
      continue;
    }

    // List items
    const liMatch = line.match(/^[-*+]\s+(.*)$/);
    if (liMatch) {
      children.push(new Paragraph({ text: liMatch[1], bullet: { level: 0 } }));
      continue;
    }

    // Link-style line (simple)
    const linkMatch = line.match(/^\[(.*)\]\((.*)\)$/);
    if (linkMatch) {
      children.push(new Paragraph(`${linkMatch[1]} — ${linkMatch[2]}`));
      continue;
    }

    // Image placeholder
    const imgMatch = line.match(/^!\[(.*)\]\((.*)\)$/);
    if (imgMatch) {
      children.push(new Paragraph(`[Image: ${imgMatch[1]}] ${imgMatch[2]}`));
      continue;
    }

    // Normal paragraph
    children.push(new Paragraph(line));
  }

  doc.addSection({ children });

  const packer = new Packer();
  const buffer = await packer.toBuffer(doc);
  await fs.writeFile('START.docx', buffer);
  console.log('START.docx written');
}

mdToDocx().catch(err => {
  console.error(err);
  process.exit(1);
});
