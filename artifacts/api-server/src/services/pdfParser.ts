import { createRequire } from "module";
import fs from "fs";

const require = createRequire(import.meta.url);
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require("pdf-parse");

export async function extractTextFromPdf(filePath: string): Promise<string> {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  if (!data.text || data.text.trim().length === 0) {
    throw new Error("Could not extract text from the PDF. The file may be scanned or image-based.");
  }
  return data.text.trim();
}
