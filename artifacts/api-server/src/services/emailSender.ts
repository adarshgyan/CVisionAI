import nodemailer from "nodemailer";
import type { AnalysisResult } from "./aiAnalyzer.js";

function getScoreColor(score: number): string {
  if (score >= 90) return "#a855f7";
  if (score >= 75) return "#22d3a5";
  if (score >= 50) return "#f59e0b";
  return "#f87171";
}

function buildHtmlEmail(analysis: AnalysisResult): string {
  const scoreColor = getScoreColor(analysis.score);

  const strengthsHtml = analysis.strengths
    .map((s) => `<li style="margin:6px 0; padding:8px 12px; background:#1a1a2e; border-left:3px solid #22d3a5; border-radius:4px;">✅ ${s}</li>`)
    .join("");

  const missingHtml = analysis.missing_skills
    .map((s) => `<li style="margin:6px 0; padding:8px 12px; background:#1a1a2e; border-left:3px solid #f87171; border-radius:4px;">⚠️ ${s}</li>`)
    .join("");

  const suggestionsHtml = analysis.improvement_suggestions
    .map((s, i) => `<li style="margin:8px 0; padding:10px 14px; background:#1a1a2e; border-radius:6px;"><strong style="color:#a855f7;">${i + 1}.</strong> ${s}</li>`)
    .join("");

  const keywordsHtml = analysis.keyword_recommendations
    .map((k) => `<span style="display:inline-block; margin:4px; padding:4px 12px; background:#2d1b4e; border:1px solid #a855f7; border-radius:20px; color:#a855f7; font-size:13px;">${k}</span>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your ResumeIQ Report</title>
</head>
<body style="margin:0; padding:0; background:#0a0a0f; font-family:'DM Sans',Arial,sans-serif; color:#f0e6ff;">
  <div style="max-width:680px; margin:0 auto; padding:40px 20px;">

    <!-- Header -->
    <div style="text-align:center; padding:40px 30px; background:linear-gradient(135deg, #6c22bd, #9b4dca, #1a0533); border-radius:16px; margin-bottom:32px;">
      <h1 style="margin:0; font-size:32px; font-weight:800; color:#fff; letter-spacing:-0.5px;">CVision AI</h1>
      <p style="margin:8px 0 0; color:#d8b4fe; font-size:15px;">AI-Powered Resume Intelligence</p>
    </div>

    <!-- Score -->
    <div style="text-align:center; background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:16px; padding:40px 24px; margin-bottom:24px;">
      <div style="display:inline-block; width:140px; height:140px; border-radius:50%; border:8px solid ${scoreColor}; line-height:126px; font-size:40px; font-weight:800; color:${scoreColor}; box-shadow:0 0 30px ${scoreColor}40;">
        ${analysis.score}
      </div>
      <p style="margin:16px 0 4px; font-size:18px; color:#9b87b8;">out of 100</p>
      <div style="display:inline-block; padding:6px 20px; background:rgba(168,85,247,0.15); border:1px solid rgba(168,85,247,0.4); border-radius:20px; font-size:14px; color:#a855f7; margin-top:8px;">
        ${analysis.role_evaluated_for}
      </div>
    </div>

    <!-- Strengths -->
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:12px; padding:24px; margin-bottom:20px;">
      <h2 style="margin:0 0 16px; font-size:18px; color:#22d3a5;">💪 Strengths</h2>
      <ul style="margin:0; padding:0; list-style:none;">${strengthsHtml}</ul>
    </div>

    <!-- Missing Skills -->
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:12px; padding:24px; margin-bottom:20px;">
      <h2 style="margin:0 0 16px; font-size:18px; color:#f87171;">🚨 Missing Skills</h2>
      <ul style="margin:0; padding:0; list-style:none;">${missingHtml}</ul>
    </div>

    <!-- Improvements -->
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:12px; padding:24px; margin-bottom:20px;">
      <h2 style="margin:0 0 16px; font-size:18px; color:#a855f7;">📈 Improvement Suggestions</h2>
      <ul style="margin:0; padding:0; list-style:none;">${suggestionsHtml}</ul>
    </div>

    <!-- ATS Feedback -->
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:12px; padding:24px; margin-bottom:20px;">
      <h2 style="margin:0 0 12px; font-size:18px; color:#a855f7;">🤖 ATS Feedback</h2>
      <p style="margin:0; line-height:1.7; color:#c4b5d4;">${analysis.ats_feedback}</p>
    </div>

    <!-- Keywords -->
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(168,85,247,0.2); border-radius:12px; padding:24px; margin-bottom:20px;">
      <h2 style="margin:0 0 12px; font-size:18px; color:#a855f7;">🔑 Keyword Recommendations</h2>
      <div>${keywordsHtml}</div>
    </div>

    <!-- Final Recommendation -->
    <div style="background:linear-gradient(135deg, rgba(108,34,189,0.3), rgba(26,5,51,0.5)); border:1px solid rgba(168,85,247,0.4); border-radius:12px; padding:28px; margin-bottom:32px;">
      <h2 style="margin:0 0 12px; font-size:18px; color:#a855f7;">🚀 Final Recommendation</h2>
      <p style="margin:0; line-height:1.7; color:#f0e6ff;">${analysis.final_recommendation}</p>
    </div>

    <!-- Footer -->
    <div style="text-align:center; padding-top:24px; border-top:1px solid rgba(168,85,247,0.15);">
      <p style="margin:0; font-size:13px; color:#6b5f7a;">Generated by CVision AI — AI-Powered Resume Intelligence</p>
    </div>
  </div>
</body>
</html>`;
}

export async function sendReportEmail(
  toEmail: string,
  analysis: AnalysisResult
): Promise<void> {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const html = buildHtmlEmail(analysis);
  const subject = `📊 Your CVision AI Report — ${analysis.role_evaluated_for} | Score: ${analysis.score}/100`;

  await transporter.sendMail({
    from: `"CVision AI" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject,
    html,
  });
}
