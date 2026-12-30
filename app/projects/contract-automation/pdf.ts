type PdfSection = readonly [title: string, body: string];

type ContractPdfInput = {
  title: string;
  reference: string;
  sections: readonly PdfSection[];
  locale: "pt-BR" | "en";
};

const winAnsiSpecials: Record<string, number> = {
  "€": 0x80, "‚": 0x82, "ƒ": 0x83, "„": 0x84, "…": 0x85,
  "†": 0x86, "‡": 0x87, "ˆ": 0x88, "‰": 0x89, "Š": 0x8a,
  "‹": 0x8b, "Œ": 0x8c, "Ž": 0x8e, "‘": 0x91, "’": 0x92,
  "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97,
  "˜": 0x98, "™": 0x99, "š": 0x9a, "›": 0x9b, "œ": 0x9c,
  "ž": 0x9e, "Ÿ": 0x9f,
};

function encodePdfText(value: string) {
  return Array.from(value).map((character) => {
    const codePoint = character.codePointAt(0) ?? 0x3f;
    const byte = winAnsiSpecials[character]
      ?? (codePoint <= 0x7f || (codePoint >= 0xa0 && codePoint <= 0xff) ? codePoint : 0x3f);

    if (byte > 0x7f) return `\\${byte.toString(8).padStart(3, "0")}`;
    if (character === "(" || character === ")" || character === "\\") return `\\${character}`;
    return character;
  }).join("");
}

function wrapText(value: string, maxLength = 82) {
  return value.split(/\s+/).reduce<string[]>((lines, word) => {
    const currentLine = lines.at(-1);
    if (!currentLine || `${currentLine} ${word}`.length > maxLength) {
      lines.push(word);
    } else {
      lines[lines.length - 1] = `${currentLine} ${word}`;
    }
    return lines;
  }, []);
}

function textCommand(x: number, y: number, font: string, size: number, value: string) {
  return `BT /${font} ${size} Tf 0.12 0.16 0.13 rg 1 0 0 1 ${x} ${y} Tm (${encodePdfText(value)}) Tj ET\n`;
}

export function createContractPdf({ title, reference, sections, locale }: ContractPdfInput) {
  const lines: Array<{ text: string; font: "F1" | "F2"; size: number; gap: number }> = [
    { text: title, font: "F2", size: 16, gap: 24 },
    { text: reference, font: "F1", size: 9, gap: 22 },
    {
      text: locale === "en" ? "DEMONSTRATION DRAFT - NO LEGAL EFFECT" : "MINUTA DE DEMONSTRAÇÃO - SEM VALIDADE JURÍDICA",
      font: "F2",
      size: 8,
      gap: 24,
    },
  ];

  sections.forEach(([heading, body], index) => {
    lines.push({ text: `${index + 1}. ${heading}`, font: "F2", size: 10, gap: 16 });
    wrapText(body.replace(/\n/g, " ")).forEach((line) => {
      lines.push({ text: line, font: "F1", size: 9, gap: 13 });
    });
    lines.push({ text: "", font: "F1", size: 9, gap: 7 });
  });

  let y = 790;
  let stream = "0.48 0.72 0.58 RG 0.8 w 48 772 m 547 772 l S\n";
  for (const line of lines) {
    y -= line.gap;
    if (line.text) stream += textCommand(50, y, line.font, line.size, line.text);
  }

  y -= 8;
  const signatureLabel = locale === "en" ? "SIGNATURES" : "ASSINATURAS";
  stream += textCommand(50, y, "F2", 9, signatureLabel);
  y -= 36;
  stream += `0.45 0.62 0.5 RG 0.7 w 50 ${y} m 270 ${y} l S\n`;
  stream += `0.45 0.62 0.5 RG 0.7 w 325 ${y} m 545 ${y} l S\n`;
  stream += textCommand(50, y - 14, "F1", 8, locale === "en" ? "Authorized signer 1" : "Signatário autorizado 1");
  stream += textCommand(325, y - 14, "F1", 8, locale === "en" ? "Authorized signer 2" : "Signatário autorizado 2");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}
