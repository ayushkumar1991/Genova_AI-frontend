/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import React, { useState, useEffect, useRef, type FC, type ComponentType } from "react";
import {
  ChevronRight,
  Dna,
  Brain,
  Shield,
  Zap,
  Globe,
  Search,
  BarChart3,
  Cpu, Microscope, Building2,Rocket, FlaskConical, BookText, Code, Settings, Twitter, Github, Linkedin, Mail
}
from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import the 3D component to avoid SSR issues
// Make sure the path to your component is correct
const TorusKnot3D = dynamic(() => import('../components/TorusKnot3D'), { ssr: false });


// ------------------ 3D DNA HELIX ANIMATION ------------------
const DNAHelix: FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 300;

    let animationId: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const radius = 60;
      const helixHeight = 250;
      const turns = 3;

      for (let strand = 0; strand < 2; strand++) {
        ctx.beginPath();
        ctx.strokeStyle = strand === 0 ? "#3b82f6" : "#8b5cf6";
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = strand === 0 ? "#3b82f6" : "#8b5cf6";

        for (let i = 0; i < helixHeight; i += 2) {
          const angle =
            (i / helixHeight) * turns * Math.PI * 2 + time + strand * Math.PI;
          const x = centerX + Math.cos(angle) * radius;
          const y = i + 25;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          if (i % 20 === 0) {
            const oppositeAngle = angle + Math.PI;
            const oppositeX = centerX + Math.cos(oppositeAngle) * radius;

            ctx.save();
            ctx.strokeStyle = "#10b981";
            ctx.lineWidth = 2;
            ctx.shadowBlur = 8;
            ctx.shadowColor = "#10b981";
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(oppositeX, y);
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.stroke();
      }

      time += 0.02;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="absolute top-20 right-10 opacity-30 pointer-events-none">
      <canvas ref={canvasRef} className="transform rotate-12" />
    </div>
  );
};

// ------------------ FLOATING PARTICLES ------------------
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

const ParticleSystem: FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const particleCount = 50;

    const colors: string[] = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b"];

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.5 + 0.1,
    color: colors[Math.floor(Math.random() * colors.length)]!, // non-null assertion here
  });
}


    let animationId: number;

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
              ctx.save();
              ctx.globalAlpha = ((100 - distance) / 100) * 0.1;
              ctx.strokeStyle = particle.color;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.stroke();
              ctx.restore();
            }
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
};


// ------------------ 3D DNA SEQUENCE WITH DEPTH ------------------
const DNASequence3D: FC = () => {
  const [sequence, setSequence] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const bases = ["A", "T", "G", "C"];
  const baseColors: Record<string, string> = {
    A: "text-red-400",
    T: "text-blue-400",
    G: "text-green-400",
    C: "text-yellow-400"
  };

  useEffect(() => {
    const generateSequence = () => {
      let newSequence = "";
      for (let i = 0; i < 60; i++) {
        newSequence += bases[Math.floor(Math.random() * bases.length)];
      }
      setSequence(newSequence);
    };

    generateSequence();
    const interval = setInterval(generateSequence, 4000);

    const highlightInterval = setInterval(() => {
      setHighlightIndex(prev => (prev + 1) % 60);
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(highlightInterval);
    };
  }, []);

  return (
    <div className="relative mb-8 p-6 bg-black/40 rounded-xl border border-gray-700/50 backdrop-blur-md overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-green-600/5 animate-pulse"></div>
      <div className="relative font-mono text-base tracking-wider flex flex-wrap justify-center gap-1">
        {sequence.split('').map((base, index) => (
          <span
            key={index}
            className={`
              inline-block transition-all duration-300 transform
              ${baseColors[base]}
              ${highlightIndex === index
                ? 'scale-125 text-white shadow-lg animate-pulse'
                : 'hover:scale-110'
              }
            `}
            style={{
              transform: `translateZ(${highlightIndex === index ? '20px' : '0'})`,
              textShadow: highlightIndex === index ? '0 0 20px currentColor' : '0 0 10px currentColor'
            }}
          >
            {base}
          </span>
        ))}
      </div>
    </div>
  );
};

// ------------------ 3D FLOATING DNA STRANDS ------------------
interface FloatingDNAStrandProps {
  delay?: number;
  position?: 'left' | 'right';
}

const FloatingDNAStrand3D: FC<FloatingDNAStrandProps> = ({ delay = 0, position = 'left' }) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => prev + 1);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed ${position === 'left' ? 'left-10' : 'right-10'} top-1/2 opacity-20 pointer-events-none z-10`}
      style={{
        animation: `float3d 10s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        transform: `translateY(-50%) rotateY(${rotation}deg) rotateX(${Math.sin(rotation * 0.02) * 20}deg)`
      }}
    >
      <Dna size={40} className="text-blue-400 drop-shadow-lg" />
    </div>
  );
};

// ------------------ ENHANCED FEATURE CARD WITH 3D EFFECTS ------------------
interface FeatureCard3DProps {
  icon: ComponentType<{ size: number, className: string }>;
  title: string;
  description: string;
  accent?: "blue" | "purple" | "green" | "orange";
}

const FeatureCard3D: FC<FeatureCard3DProps> = ({ icon: Icon, title, description, accent = "blue" }) => {
  const [isHovered, setIsHovered] = useState(false);

  const accentColors = {
    blue: "from-blue-600/20 to-cyan-600/20 border-blue-500/30 hover:border-blue-400/60",
    purple: "from-purple-600/20 to-pink-600/20 border-purple-500/30 hover:border-purple-400/60",
    green: "from-green-600/20 to-emerald-600/20 border-green-500/30 hover:border-green-400/60",
    orange: "from-orange-600/20 to-red-600/20 border-orange-500/30 hover:border-orange-400/60"
  };

  return (
    <div
      className={`
        p-6 rounded-xl bg-gradient-to-br ${accentColors[accent]}
        border backdrop-blur-sm transition-all duration-500
        hover:scale-105 hover:shadow-2xl group cursor-pointer
        transform-gpu perspective-1000
      `}
      style={{
        transform: isHovered
          ? 'translateY(-10px) rotateX(5deg) rotateY(5deg)'
          : 'translateY(0) rotateX(0) rotateY(0)',
        boxShadow: isHovered
          ? `0 25px 50px -12px ${accent === 'blue' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(139, 92, 246, 0.3)'}`
          : 'none'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="p-3 rounded-lg bg-white/10 group-hover:bg-white/20 transition-all duration-300"
          style={{
            transform: isHovered ? 'rotateY(360deg)' : 'rotateY(0deg)',
            transition: 'transform 0.5s'
          }}
        >
          <Icon size={24} className="text-white drop-shadow-lg" />
        </div>
        <h3 className="font-semibold text-white text-lg">{title}</h3>
      </div>
      <p className="text-gray-300 leading-relaxed">{description}</p>

      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
      </div>
    </div>
  );
};

// ------------------ 3D STAT CARD ------------------
interface StatCard3DProps {
  number: string;
  label: string;
  accent?: "blue" | "purple" | "green" | "orange";
}

const StatCard3D: FC<StatCard3DProps> = ({ number, label, accent = "blue" }) => {
  const [isVisible, setIsVisible] = useState(false);

  const accentColors = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    green: "text-green-400",
    orange: "text-orange-400"
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`
        text-center p-6 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10
        hover:bg-black/40 transition-all duration-500 transform hover:scale-105
        ${isVisible ? 'animate-bounce-in' : 'opacity-0'}
      `}
    >
      <div className={`text-4xl font-bold ${accentColors[accent]} mb-2 drop-shadow-lg`}>
        {number}
      </div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
};

// ------------------ ENHANCED HEADER WITH 3D LOGO ------------------
const Header3D: FC = () => {
  const [logoRotation, setLogoRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogoRotation(prev => prev + 1);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-900/70 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-3">
          <div
            style={{
              transform: `rotateY(${logoRotation}deg) rotateX(${Math.sin(logoRotation * 0.1) * 10}deg)`,
            }}
          >
            <Dna size={32} className="text-blue-400 drop-shadow-lg" />
          </div>
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-xl font-bold text-transparent">
            GenovaAI
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="/"
            className="relative text-slate-200 px-3 py-2 text-base font-medium transition-colors duration-300 hover:text-white group"
          >
            <span>Home</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 blur-md scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
          </a>
          <a
            href="#features"
            className="relative text-slate-200 px-3 py-2 text-base font-medium transition-colors duration-300 hover:text-white group"
          >
            <span>Features</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 blur-md scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
          </a>
          <a
            href="/pricing"
            className="relative text-slate-200 px-3 py-2 text-base font-medium transition-colors duration-300 hover:text-white group"
          >
            <span>Pricing</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 blur-md scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
          </a>
          <a
            href="#about"
            className="relative text-slate-200 px-3 py-2 text-base font-medium transition-colors duration-300 hover:text-white group"
          >
            <span>About</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 blur-md scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
          </a>
        </nav>
        <a
          href="/verification?redirect=/dashboard"
          className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold transition-all duration-300 hover:scale-105 hover:from-blue-500 hover:to-purple-500 hover:shadow-lg"
        >
          Go to Dashboard
        </a>
      </div>
    </header>
  );
};


// FOOTER
const GenovaAILogo: FC = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2L28.1244 9V23L16 30L3.87564 23V9L16 2Z" stroke="url(#logo-gradient-outer)" strokeWidth="1.5"/>
    <path d="M10 12C12 10 18 10 20 12C22 14 22 18 20 20C18 22 12 22 10 20C8 18 8 14 10 12Z" stroke="url(#logo-gradient-inner)" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M10 20C12 22 18 22 20 20C22 18 22 14 20 12C18 10 12 10 10 12" stroke="url(#logo-gradient-inner)" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="2 2"/>
    <defs>
      <linearGradient id="logo-gradient-outer" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#38bdf8"/>
        <stop offset="1" stopColor="#84cc16"/>
      </linearGradient>
      <linearGradient id="logo-gradient-inner" x1="10" y1="10" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6ee7b7"/>
        <stop offset="1" stopColor="#facc15"/>
      </linearGradient>
    </defs>
  </svg>
);


const Footer3D: FC = () => (
  <footer className="relative mt-24 overflow-hidden bg-slate-950/90 backdrop-blur-3xl border-t border-emerald-500/20 shadow-[0_-15px_60px_-15px_rgba(16,185,129,0.15)]">
    <div className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\' width=\'32\' height=\'32\' fill=\'none\' stroke-width=\'0.7\' stroke=\'rgba(74, 222, 128, 0.1)\'%3E%3Cpath d=\'M0 .5 L32 .5 M.5 0 L.5 32\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          animation: 'gridScroll 80s linear infinite',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(40%_40%_at_15%_15%,rgba(52,211,153,0.1),transparent),radial-gradient(40%_40%_at_85%_75%,rgba(251,191,36,0.1),transparent),linear-gradient(to_right,transparent,rgba(74,222,128,0.08),transparent)] [background-size:8px_100%] animate-[dataGlow_10s_linear_infinite]" />
    </div>
    <style jsx>{`
      @keyframes gridScroll { to { background-position: 1024px 512px; } }
      @keyframes dataGlow {
        0% { background-position: 0 0; }
        100% { background-position: 100% 0; }
      }
    `}</style>

    <div className="relative container mx-auto grid gap-16 px-6 py-20 text-sm text-gray-300 md:grid-cols-12">
      <div className="md:col-span-4">
        <div className="mb-5 flex items-center gap-3">
          <GenovaAILogo />
          <span className="text-2xl font-extrabold text-white tracking-wider">GenovaAI</span>
        </div>
        <p className="max-w-prose leading-relaxed text-gray-400 font-light">
          Harnessing advanced AI to decode the language of life, transforming genomic data into actionable biological insights.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href="https://twitter.com/GenovaAITech" aria-label="Follow GenovaAI on X/Twitter" className="group h-10 w-10 flex justify-center items-center rounded-xl bg-white/5 border border-white/10 text-emerald-300 hover:bg-emerald-600/80 hover:border-emerald-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-emerald-500/30">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="https://github.com/GenovaAILabs" aria-label="GenovaAI on GitHub" className="group h-10 w-10 flex justify-center items-center rounded-xl bg-white/5 border border-white/10 text-emerald-300 hover:bg-slate-700/80 hover:border-slate-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-slate-600/30">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com/company/GenovaAI-Biotech" aria-label="GenovaAI on LinkedIn" className="group h-10 w-10 flex justify-center items-center rounded-xl bg-white/5 border border-white/10 text-emerald-300 hover:bg-blue-600/80 hover:border-blue-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-blue-600/30">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="mailto:info@genova.ai" className="group h-10 flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 text-emerald-300 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-lime-500 hover:border-emerald-400 hover:text-white transition-all duration-300 shadow-md hover:shadow-emerald-500/30">
            <Mail className="h-5 w-5" />
            <span className="text-xs font-semibold">Inquire</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 md:col-span-5 md:grid-cols-3">
        <div>
          <h4 className="mb-5 font-bold text-white uppercase tracking-wider">Platform</h4>
          <ul className="space-y-4">
            <li className="group"><a href="/platform/dashboard" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Brain className="h-4 w-4 opacity-70 group-hover:opacity-100" /> AI Workbench</a></li>
            <li className="group"><a href="/platform/genomic-insights" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Microscope className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Genomic Insights</a></li>
            <li className="group"><a href="/platform/api-integrations" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Code className="h-4 w-4 opacity-70 group-hover:opacity-100" /> API & SDKs</a></li>
            <li className="group"><a href="/platform/pricing" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Settings className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Solutions</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-bold text-white uppercase tracking-wider">Resources</h4>
          <ul className="space-y-4">
            <li className="group"><a href="/resources/blog" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><BookText className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Tech Blog</a></li>
            <li className="group"><a href="/resources/scientific-publications" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><FlaskConical className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Research</a></li>
            <li className="group"><a href="/resources/documentation" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><BookText className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Docs</a></li>
            <li className="group"><a href="/resources/community" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Globe className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Community</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-5 font-bold text-white uppercase tracking-wider">Company</h4>
          <ul className="space-y-4">
            <li className="group"><a href="/company/about" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Building2 className="h-4 w-4 opacity-70 group-hover:opacity-100" /> About Us</a></li>
            <li className="group"><a href="/company/careers" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Rocket className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Careers</a></li>
            <li className="group"><a href="/company/contact" className="inline-flex items-center gap-2 transition-all duration-300 text-gray-400 hover:text-emerald-300 group-hover:pl-2"><Mail className="h-4 w-4 opacity-70 group-hover:opacity-100" /> Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="md:col-span-3">
        <h4 className="mb-5 font-bold text-white uppercase tracking-wider">Stay Connected</h4>
        <p className="text-gray-400 mb-6 font-light">Join our newsletter for breakthrough insights, platform updates, and exclusive research notes.</p>
        <form
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => e.preventDefault()}
          className="rounded-xl border border-white/10 p-2 transition-all duration-300 focus-within:border-emerald-500/50 focus-within:ring-2 focus-within:ring-emerald-500/20 shadow-lg"
        >
          <div className="flex items-center">
            <input
              id="newsletter" type="email" placeholder="your.lab@institution.com"
              className="w-full bg-transparent px-3 py-2.5 text-slate-200 placeholder:text-slate-500 outline-none text-base" required
            />
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-br from-emerald-500 to-lime-500 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-emerald-400 hover:to-lime-400 hover:shadow-[0_0_25px_rgba(74,222,128,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-white"
            >
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </div>

    <div className="relative border-t border-emerald-500/10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-5 px-6 py-6 text-xs text-gray-500 md:flex-row">
        <p>© {new Date().getFullYear()} GenovaAI Technologies Inc. All Rights Reserved. Bio-informatics driven, AI-powered.</p>
        <div className="flex items-center gap-6">
          <a href="/privacy-policy" className="transition hover:text-emerald-300">Privacy Policy</a>
          <a href="/terms-of-service" className="transition hover:text-emerald-300">Terms of Service</a>
          <span className="text-white/10">|</span>
          <span className="text-gray-500">v1.1.0-beta</span>
        </div>
      </div>
    </div>
  </footer>
);


// ------------------ MAIN LANDING PAGE WITH 3D EFFECTS ------------------
export default function DNAHeroPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  
  // Return a placeholder or null to avoid hydration errors with 3D components
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 text-white overflow-hidden relative">
      <ParticleSystem />
      <Header3D />

      <FloatingDNAStrand3D delay={0} position="left" />
      <FloatingDNAStrand3D delay={3} position="right" />
      <DNAHelix />

      <div className="absolute left-0 right-0" style={{ zIndex: 5 }}>
        <TorusKnot3D />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-44 pb-32">
        <div className="text-center max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-600/20 border border-blue-500/30 rounded-full text-sm text-blue-300 mb-10 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
            <Cpu size={18} className="animate-spin-slow" />
            <span>Powered by Evo2 Large Language Model</span>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent leading-tight animate-fade-in-up relative">
            AI-Powered DNA
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
              Variant Analysis
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Predict the pathogenicity of genetic mutations with state-of-the-art machine learning
          </p>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <DNASequence3D />
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a
              href="/dashboard"
              className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl flex items-center gap-3 group"
            >
              <span>Start Analysis</span>
              <ChevronRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
            </a>
            <button className="px-10 py-5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-semibold text-lg transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:shadow-xl">
              View Demo
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <StatCard3D number="99.2%" label="Accuracy" accent="blue" />
            <StatCard3D number="<1s" label="Analysis Time" accent="purple" />
            <StatCard3D number="H100" label="GPU Powered" accent="green" />
            <StatCard3D number="24/7" label="Available" accent="orange" />
          </div>
        </div>
      </div>

      <div id="features" className="relative z-10 container mx-auto px-6 pb-32">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Comprehensive Genetic Analysis Suite
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Everything you need to analyze genetic variants and predict their clinical significance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <FeatureCard3D
            icon={Brain}
            title="AI-Powered Predictions"
            description="Advanced Evo2 model analyzes mutations with state-of-the-art accuracy for pathogenicity prediction"
            accent="blue"
          />
          <FeatureCard3D
            icon={Shield}
            title="ClinVar Integration"
            description="Compare AI predictions against established clinical classifications from the ClinVar database"
            accent="purple"
          />
          <FeatureCard3D
            icon={Search}
            title="Gene Explorer"
            description="Browse chromosomes, search specific genes like BRCA1, and explore reference genome sequences"
            accent="green"
          />
          <FeatureCard3D
            icon={Globe}
            title="Multiple Assemblies"
            description="Support for different genome assemblies including hg38 with comprehensive coverage"
            accent="orange"
          />
          <FeatureCard3D
            icon={Zap}
            title="GPU Acceleration"
            description="Lightning-fast analysis powered by H100 GPUs deployed on Modal's serverless infrastructure"
            accent="blue"
          />
          <FeatureCard3D
            icon={BarChart3}
            title="Confidence Scoring"
            description="Get detailed confidence estimates for each prediction with comprehensive analysis metrics"
            accent="purple"
          />
        </div>
      </div>

      <Footer3D />

      <style jsx>{`
        @keyframes float3d {
          0%, 100% {
            transform: translateY(-50%) translateZ(0) rotateY(0deg) rotateX(0deg);
          }
          25% {
            transform: translateY(-60%) translateZ(20px) rotateY(90deg) rotateX(10deg);
          }
          50% {
            transform: translateY(-40%) translateZ(-10px) rotateY(180deg) rotateX(-5deg);
          }
          75% {
            transform: translateY(-70%) translateZ(15px) rotateY(270deg) rotateX(15deg);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(20px);
          }
          50% {
            opacity: 1;
            transform: scale(1.1) translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 1s ease-out forwards;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}

