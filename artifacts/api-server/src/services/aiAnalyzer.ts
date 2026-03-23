import { GoogleGenerativeAI } from "@google/generative-ai";

export interface AnalysisResult {
  score: number;
  role_evaluated_for: string;
  strengths: string[];
  missing_skills: string[];
  improvement_suggestions: string[];
  ats_feedback: string;
  keyword_recommendations: string[];
  final_recommendation: string;
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeResume(resumeText: string, role?: string): Promise<AnalysisResult> {
  const roleContext = role && role.trim() ? role.trim() : "General (no specific role)";

  const prompt = `You are an expert resume reviewer and career coach. Analyze the following resume for a candidate applying for the role: "${roleContext}".

Evaluate the resume on:
1. ATS (Applicant Tracking System) compatibility
2. Structure and formatting clarity
3. Relevant skills and keywords for the target role
4. Impact and quantification of achievements
5. Overall professional presentation

Return ONLY a valid JSON object with no markdown, no code blocks, no prose outside the JSON. The JSON must match exactly this structure:

{
  "score": <integer 0-100>,
  "role_evaluated_for": "<role name>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "missing_skills": ["<missing skill 1>", "<missing skill 2>", ...],
  "improvement_suggestions": ["<suggestion 1>", "<suggestion 2>", ...],
  "ats_feedback": "<detailed ATS feedback paragraph>",
  "keyword_recommendations": ["<keyword 1>", "<keyword 2>", ...],
  "final_recommendation": "<overall recommendation paragraph>"
}

Be specific to the role "${roleContext}". Provide at least 3 strengths, 3 missing skills, 4 improvement suggestions, and 6 keyword recommendations. Be honest and constructive.

RESUME TEXT:
${resumeText}`;

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  let responseText: string;
  try {
    const result = await model.generateContent(prompt);
    responseText = result.response.text();
  } catch (err) {
    throw new Error(`AI analysis failed: ${(err as Error).message}`);
  }

  const cleaned = responseText
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/gi, "")
    .trim();

  let parsed: AnalysisResult;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("AI returned invalid JSON. Please try again.");
    }
    parsed = JSON.parse(jsonMatch[0]);
  }

  parsed.score = Math.max(0, Math.min(100, Math.round(parsed.score)));
  return parsed;
}
