import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, FileText, CheckCircle2, AlertTriangle, 
  ChevronDown, Mail, Briefcase, Zap, Star, ShieldCheck,
  RefreshCw, XCircle, FileWarning
} from "lucide-react";
import { useAnalyzeResume, type AnalysisResult } from "@/hooks/use-analyze";
import { CircularProgress } from "@/components/CircularProgress";
import { GlassCard } from "@/components/GlassCard";
import { cn } from "@/lib/utils";

const JOB_ROLES = [
  "Backend Developer",
  "Frontend Developer",
  "Full Stack Developer",
  "Data Scientist / ML Engineer",
  "UI/UX Designer",
  "HR / Human Resources",
  "Product Manager",
  "Other"
];

const LOADING_MESSAGES = [
  "📄 Reading your resume...",
  "🤖 Analyzing for the selected role...",
  "📊 Scoring your resume out of 100...",
  "✉️ Preparing your report...",
  "🚀 Almost there..."
];

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [role, setRole] = useState<string>("");
  const [customRole, setCustomRole] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'success' | 'error'>('idle');
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const analyzeMutation = useAnalyzeResume();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 5242880, // 5MB
    multiple: false
  });

  // Cycle loading messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === 'analyzing') {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleAnalyze = async () => {
    if (!file || !email) return;

    setStatus('analyzing');
    setLoadingMsgIndex(0);
    setErrorMsg("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", email);
    
    const finalRole = role === "Other" ? customRole : role;
    if (finalRole && finalRole.trim() !== "") {
      formData.append("role", finalRole);
    }

    analyzeMutation.mutate(formData, {
      onSuccess: () => {
        setStatus('success');
      },
      onError: (err) => {
        setErrorMsg(err.error || "Failed to analyze resume. Please try again.");
        setStatus('error');
      }
    });
  };

  const handleReset = () => {
    setStatus('idle');
    setFile(null);
    setRole("");
    setCustomRole("");
    setEmail("");
    analyzeMutation.reset();
  };

  return (
    <main className="relative min-h-screen w-full selection:bg-primary/30">
      {/* Abstract Background Image via API requirement */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Abstract dark glassmorphism background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        
        <AnimatePresence mode="wait">
          
          {/* ===================== UPLOAD FORM STATE ===================== */}
          {(status === 'idle' || status === 'error') && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center max-w-2xl mx-auto space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl mb-4 shadow-xl border border-white/10 ring-1 ring-primary/20">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
                  CVision<span className="text-gradient"> AI</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
                  AI-powered resume intelligence. Upload your PDF and get structured, LLM-driven feedback aligned with real hiring signals.
                </p>
              </div>

              <GlassCard className="w-full space-y-6 !p-8">
                
                {/* Error Banner */}
                {status === 'error' && (
                  <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                    <p className="text-destructive text-sm font-medium">{errorMsg}</p>
                  </div>
                )}

                {/* Drag & Drop Zone */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Resume Document
                  </label>
                  <div
                    {...getRootProps()}
                    className={cn(
                      "relative overflow-hidden group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer bg-black/20",
                      isDragActive ? "border-primary bg-primary/10 shadow-[0_0_30px_rgba(168,85,247,0.2)]" : "border-white/20 hover:border-white/40 hover:bg-white/5",
                      isDragReject && "border-destructive bg-destructive/10",
                      file && "border-emerald-500/50 bg-emerald-500/5"
                    )}
                  >
                    <input {...getInputProps()} />
                    {file ? (
                      <div className="flex flex-col items-center text-emerald-400 space-y-2 z-10">
                        <CheckCircle2 className="w-10 h-10" />
                        <span className="font-medium text-white">{file.name}</span>
                        <span className="text-xs text-white/50">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-white/50 space-y-3 z-10">
                        <div className="p-4 bg-white/5 rounded-full group-hover:scale-110 transition-transform">
                          <UploadCloud className="w-8 h-8 text-white/80 group-hover:text-primary transition-colors" />
                        </div>
                        <p className="font-medium">
                          <span className="text-primary font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs">PDF only (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Role Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-primary" />
                    Target Role <span className="text-white/30 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full appearance-none bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
                    >
                      <option value="" className="bg-background text-white/50">General Analysis</option>
                      {JOB_ROLES.map((r) => (
                        <option key={r} value={r} className="bg-background text-white">{r}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                  </div>
                </div>

                {/* Custom Role Input */}
                <AnimatePresence>
                  {role === "Other" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2 overflow-hidden"
                    >
                      <input
                        type="text"
                        placeholder="e.g. Cybersecurity Analyst"
                        value={customRole}
                        onChange={(e) => setCustomRole(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleAnalyze}
                  disabled={!file || !email}
                  className="w-full relative group overflow-hidden bg-white text-black font-bold text-lg rounded-xl px-4 py-4 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-fuchsia-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 group-hover:text-white transition-colors">
                    Analyze My Resume
                  </span>
                </button>
              </GlassCard>
            </motion.div>
          )}

          {/* ===================== LOADING STATE ===================== */}
          {status === 'analyzing' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center py-20 min-h-[60vh]"
            >
              <div className="relative w-40 h-40 flex items-center justify-center mb-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-t-2 border-r-2 border-primary"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border-b-2 border-l-2 border-fuchsia-500 opacity-60"
                />
                <Zap className="w-10 h-10 text-primary drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
              </div>
              
              <div className="h-12 relative overflow-hidden flex items-center justify-center w-full">
                <AnimatePresence mode="popLayout">
                  <motion.p
                    key={loadingMsgIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute text-xl md:text-2xl font-display font-medium text-white text-center"
                  >
                    {LOADING_MESSAGES[loadingMsgIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-8 text-white/40 text-sm max-w-sm text-center">
                Our AI models are performing a deep structural analysis of your resume formatting, keywords, and narrative flow.
              </p>
            </motion.div>
          )}

          {/* ===================== RESULTS STATE ===================== */}
          {status === 'success' && analyzeMutation.data && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, staggerChildren: 0.1 }}
              className="w-full space-y-8 pb-12"
            >
              
              {/* Header / Top Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center py-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full mix-blend-screen" />
                  <h3 className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-6">Match Score</h3>
                  <CircularProgress score={analyzeMutation.data.score} />
                </GlassCard>

                <GlassCard className="lg:col-span-2 flex flex-col justify-center">
                  <h2 className="text-3xl font-display font-bold text-white mb-2">Analysis Complete</h2>
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm font-medium text-white/80">
                      Evaluated for: <span className="text-primary font-bold ml-1">{analyzeMutation.data.role_evaluated_for || "General Fit"}</span>
                    </span>
                  </div>
                  
                  {analyzeMutation.data.email_sent ? (
                    <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-xl">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <p className="text-emerald-100 text-sm">Full report has been emailed to <span className="font-semibold text-white">{email}</span></p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/20 px-4 py-3 rounded-xl">
                      <XCircle className="w-5 h-5 text-destructive shrink-0" />
                      <p className="text-red-200 text-sm">Could not send email report. {analyzeMutation.data.email_error}</p>
                    </div>
                  )}
                </GlassCard>
              </div>

              {/* Strengths & Missing Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard className="border-t-4 border-t-emerald-500/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-500/20 rounded-lg">
                      <Star className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Strengths</h3>
                  </div>
                  <ul className="space-y-4">
                    {analyzeMutation.data.strengths.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-white/80 leading-relaxed">{item}</span>
                      </li>
                    ))}
                    {analyzeMutation.data.strengths.length === 0 && (
                      <p className="text-white/50 italic">No standout strengths identified.</p>
                    )}
                  </ul>
                </GlassCard>

                <GlassCard className="border-t-4 border-t-amber-500/50">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-amber-500/20 rounded-lg">
                      <FileWarning className="w-5 h-5 text-amber-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Missing Skills</h3>
                  </div>
                  <ul className="space-y-4">
                    {analyzeMutation.data.missing_skills.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <span className="text-white/80 leading-relaxed">{item}</span>
                      </li>
                    ))}
                    {analyzeMutation.data.missing_skills.length === 0 && (
                      <p className="text-white/50 italic">No critical missing skills found.</p>
                    )}
                  </ul>
                </GlassCard>
              </div>

              {/* Improvement Suggestions */}
              <GlassCard>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-primary" />
                  Actionable Suggestions
                </h3>
                <div className="grid gap-4">
                  {analyzeMutation.data.improvement_suggestions.map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-black/20 rounded-xl border border-white/5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-white/80 pt-1 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* ATS & Keywords Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    ATS Compatibility
                  </h3>
                  <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
                    {analyzeMutation.data.ats_feedback}
                  </p>
                </GlassCard>

                <GlassCard>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Recommended Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {analyzeMutation.data.keyword_recommendations.map((kw, i) => (
                      <span key={i} className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary-foreground text-sm font-medium rounded-lg">
                        {kw}
                      </span>
                    ))}
                    {analyzeMutation.data.keyword_recommendations.length === 0 && (
                      <p className="text-white/50 italic">No extra keywords recommended.</p>
                    )}
                  </div>
                </GlassCard>
              </div>

              {/* Final Recommendation */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-purple-900/40 to-black border border-primary/30 p-8 shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full" />
                <h3 className="text-2xl font-display font-bold text-white mb-4">Final Verdict</h3>
                <p className="text-lg text-white/90 leading-relaxed relative z-10">
                  {analyzeMutation.data.final_recommendation}
                </p>
              </div>

              {/* Reset Action */}
              <div className="flex justify-center pt-8">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
                >
                  <RefreshCw className="w-5 h-5" />
                  Analyze Another Resume
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
