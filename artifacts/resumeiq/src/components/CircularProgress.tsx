import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CircularProgressProps {
  score: number;
  className?: string;
}

export function CircularProgress({ score, className }: CircularProgressProps) {
  const [displayScore, setDisplayScore] = useState(0);

  // Determine color based on score
  let strokeColor = "text-red-500";
  let glowColor = "shadow-red-500/50";
  if (score >= 50 && score < 75) {
    strokeColor = "text-amber-500";
    glowColor = "shadow-amber-500/50";
  } else if (score >= 75 && score < 90) {
    strokeColor = "text-emerald-500";
    glowColor = "shadow-emerald-500/50";
  } else if (score >= 90) {
    strokeColor = "text-primary";
    glowColor = "shadow-primary/50";
  }

  // Count up animation for the text
  useEffect(() => {
    let startTime: number;
    const duration = 1500; // 1.5 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // easeOutQuart curve
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setDisplayScore(Math.floor(easeProgress * score));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  const radius = 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-90 drop-shadow-2xl"
      >
        {/* Background Track */}
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="text-white/10"
        />
        {/* Animated Progress Ring */}
        <motion.circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + " " + circumference}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className={strokeColor}
          style={{ filter: `drop-shadow(0 0 8px currentColor)` }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      
      {/* Score Text */}
      <div className="absolute flex flex-col items-center justify-center">
        <span className="font-display text-5xl font-extrabold text-white tracking-tighter">
          {displayScore}
        </span>
        <span className="text-sm text-white/50 font-medium tracking-widest uppercase mt-1">
          / 100
        </span>
      </div>
    </div>
  );
}
