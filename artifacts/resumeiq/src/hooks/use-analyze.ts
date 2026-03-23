import { useMutation } from "@tanstack/react-query";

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

export interface ErrorResponse {
  error: string;
}

export function useAnalyzeResume() {
  return useMutation<AnalysisResult, ErrorResponse, FormData>({
    mutationFn: async (formData: FormData) => {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        let errorMessage = "An unknown error occurred during analysis.";
        try {
          const errorData = await res.json();
          errorMessage = errorData.error || errorMessage;
        } catch {
          errorMessage = `Error ${res.status}: ${res.statusText}`;
        }
        throw { error: errorMessage } as ErrorResponse;
      }

      return res.json() as Promise<AnalysisResult>;
    },
  });
}
