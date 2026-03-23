import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { PDFParse } = require("pdf-parse");

export async function extractTextFromPdf(filePath: string): Promise<string> {
  const parser = new PDFParse({ url: filePath });
  const result = await parser.getText();
  const text = result?.text ?? "";
  if (!text || text.trim().length === 0) {
    throw new Error(
      "Could not extract text from the PDF. The file may be scanned or image-based.",
    );
  }
  return text.trim();
}
