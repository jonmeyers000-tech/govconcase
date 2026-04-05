import { useState, useEffect, useCallback, useRef } from "react";
import { slides, scriptSections, HEADSHOT_URL, PDF_URL, PPTX_URL } from "@/lib/slideData";
import { ChevronLeft, ChevronRight, Download, FileText, Presentation, Menu, X, Maximize2, Minimize2, BarChart3, Vote, TrendingUp, TrendingDown, Minus } from "lucide-react";

// ─── Animated Counter Hook ───
function useAnimatedCounter(target: number, duration: number = 2000, start: boolean = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    let frame: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, start]);
  return value;
}

// ─── Deal Scorecard Component ───
function DealScorecard() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const grades = [
    { label: "Prime Contracts", grade: "F", color: "#EF4444", detail: "0 out of 13 — all subcontracts" },
    { label: "Revenue Growth", grade: "D", color: "#F97316", detail: "Flatlined for 10+ years" },
    { label: "Margin Quality", grade: "D+", color: "#F97316", detail: "4.53% net; pass-through model" },
    { label: "Cleared Talent", grade: "A", color: "#22C55E", detail: "36 of 44 hold TS/SCI w/ FSP" },
    { label: "Agency Diversity", grade: "F", color: "#EF4444", detail: "100% concentrated in one cluster" },
    { label: "Certifications", grade: "B+", color: "#3B82F6", detail: "ISO 9001, CMMI L3, SDB, MBE" },
    { label: "Valuation", grade: "F", color: "#EF4444", detail: "8.5x vs 3-5x industry norm" },
    { label: "Operator Fit", grade: "A+", color: "#22C55E", detail: "Multi-agency access + AWS" },
  ];

  return (
    <div ref={ref} className="bg-[#0f1629] border border-[#1e293b] p-6">
      <div className="flex items-center gap-3 mb-5">
        <BarChart3 size={18} className="text-[#2563EB]" />
        <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-lg">Deal Scorecard</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {grades.map((item, i) => (
          <div
            key={item.label}
            className="flex items-center gap-4 p-3 bg-[#0a0f1a] border border-[#1e293b] transition-all duration-500"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-20px)",
              transitionDelay: `${i * 100}ms`,
            }}
          >
            <div
              className="w-12 h-12 flex items-center justify-center font-['Space_Grotesk',sans-serif] font-black text-xl flex-shrink-0"
              style={{ color: item.color, border: `2px solid ${item.color}` }}
            >
              {item.grade}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#F8FAFC] truncate">{item.label}</div>
              <div className="text-xs text-[#64748B] truncate">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-[#1e293b] flex items-center justify-between">
        <span className="text-xs text-[#475569] font-['JetBrains_Mono',monospace]">OVERALL VERDICT</span>
        <span className="font-['Space_Grotesk',sans-serif] font-black text-2xl text-[#F97316]">PASS AT ASK</span>
      </div>
    </div>
  );
}

// ─── Valuation Gap Ticker ───
function ValuationTicker() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const askingPrice = useAnimatedCounter(11000000, 2000, visible);
  const fairValue = useAnimatedCounter(5200000, 2000, visible);
  const gap = useAnimatedCounter(5800000, 2500, visible);

  return (
    <div ref={ref} className="bg-[#0f1629] border border-[#1e293b] p-6">
      <div className="flex items-center gap-3 mb-5">
        <TrendingDown size={18} className="text-[#EF4444]" />
        <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-lg">Valuation Gap Analysis</h3>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-[#0a0f1a] border border-[#EF4444]/30">
          <div className="text-xs text-[#EF4444] uppercase tracking-wider font-['JetBrains_Mono',monospace] mb-2">Asking Price</div>
          <div className="font-['Space_Grotesk',sans-serif] font-black text-2xl text-[#EF4444]">
            ${(askingPrice / 1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-[#64748B] mt-1">8.5x EBITDA</div>
        </div>
        <div className="text-center p-4 bg-[#0a0f1a] border border-[#22C55E]/30">
          <div className="text-xs text-[#22C55E] uppercase tracking-wider font-['JetBrains_Mono',monospace] mb-2">Fair Value</div>
          <div className="font-['Space_Grotesk',sans-serif] font-black text-2xl text-[#22C55E]">
            ${(fairValue / 1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-[#64748B] mt-1">4x EBITDA (mid)</div>
        </div>
        <div className="text-center p-4 bg-[#0a0f1a] border border-[#F97316]/30">
          <div className="text-xs text-[#F97316] uppercase tracking-wider font-['JetBrains_Mono',monospace] mb-2">Overpayment</div>
          <div className="font-['Space_Grotesk',sans-serif] font-black text-2xl text-[#F97316]">
            ${(gap / 1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-[#64748B] mt-1">112% premium</div>
        </div>
      </div>
      {/* Animated bar comparison */}
      <div className="mt-5 space-y-3">
        <div>
          <div className="flex justify-between text-xs text-[#94A3B8] mb-1">
            <span>Asking Price</span>
            <span>$11.0M</span>
          </div>
          <div className="h-3 bg-[#1a2236] overflow-hidden">
            <div
              className="h-full bg-[#EF4444] transition-all duration-[2000ms] ease-out"
              style={{ width: visible ? "100%" : "0%" }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-[#94A3B8] mb-1">
            <span>Fair Value (High)</span>
            <span>$6.5M</span>
          </div>
          <div className="h-3 bg-[#1a2236] overflow-hidden">
            <div
              className="h-full bg-[#3B82F6] transition-all duration-[2000ms] ease-out"
              style={{ width: visible ? "59%" : "0%", transitionDelay: "300ms" }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs text-[#94A3B8] mb-1">
            <span>My Offer</span>
            <span>$4.5-5.0M</span>
          </div>
          <div className="h-3 bg-[#1a2236] overflow-hidden">
            <div
              className="h-full bg-[#22C55E] transition-all duration-[2000ms] ease-out"
              style={{ width: visible ? "43%" : "0%", transitionDelay: "600ms" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Revenue Chart (Animated) ───
function RevenueChart() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const data = [
    { year: "'07", rev: 2.6 }, { year: "'08", rev: 4.8 }, { year: "'09", rev: 5.2 },
    { year: "'10", rev: 7.1 }, { year: "'11", rev: 8.9 }, { year: "'12", rev: 10.2 },
    { year: "'13", rev: 9.8 }, { year: "'14", rev: 8.5 }, { year: "'15", rev: 9.1 },
    { year: "'16", rev: 8.7 }, { year: "'17", rev: 9.3 }, { year: "'18", rev: 10.1 },
    { year: "'19", rev: 11.2 }, { year: "'20", rev: 10.8 }, { year: "'21", rev: 11.5 },
    { year: "'22", rev: 10.9 }, { year: "'23", rev: 11.8 }, { year: "'24", rev: 12.4 },
  ];
  const maxRev = 14;

  return (
    <div ref={ref} className="bg-[#0f1629] border border-[#1e293b] p-6">
      <div className="flex items-center gap-3 mb-5">
        <TrendingUp size={18} className="text-[#2563EB]" />
        <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-lg">18-Year Revenue Trend</h3>
        <span className="text-xs text-[#475569] font-['JetBrains_Mono',monospace] ml-auto">$ Millions</span>
      </div>
      <div className="flex items-end gap-1 h-48">
        {data.map((d, i) => (
          <div key={d.year} className="flex flex-col items-center flex-1">
            <div className="w-full flex items-end justify-center" style={{ height: "160px" }}>
              <div
                className="w-full max-w-[28px] transition-all ease-out"
                style={{
                  height: visible ? `${(d.rev / maxRev) * 160}px` : "0px",
                  transitionDuration: "1000ms",
                  transitionDelay: `${i * 80}ms`,
                  background: d.rev >= 10 ? "#2563EB" : "#1e3a5f",
                }}
              />
            </div>
            <span className="text-[9px] text-[#475569] mt-1 font-['JetBrains_Mono',monospace]">{d.year}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-[#1e293b] flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Minus size={14} className="text-[#F97316]" />
          <span className="text-xs text-[#94A3B8]">Growth stalled after 2012 — flatlined for a decade</span>
        </div>
      </div>
    </div>
  );
}

// ─── Audience Poll Component ───
function AudiencePoll() {
  const [vote, setVote] = useState<string | null>(null);
  const [results, setResults] = useState({ buy: 12, pass: 67, negotiate: 21 });

  const handleVote = (choice: string) => {
    if (vote) return;
    setVote(choice);
    setResults(prev => ({
      ...prev,
      [choice]: prev[choice as keyof typeof prev] + 1,
    }));
  };

  const total = results.buy + results.pass + results.negotiate;

  return (
    <div className="bg-[#0f1629] border border-[#1e293b] p-6">
      <div className="flex items-center gap-3 mb-5">
        <Vote size={18} className="text-[#A855F7]" />
        <h3 className="font-['Space_Grotesk',sans-serif] font-bold text-lg">Would You Buy This Company?</h3>
      </div>
      <p className="text-sm text-[#94A3B8] mb-5">
        $12.4M revenue, $1.3M EBITDA, zero prime contracts, 36 cleared employees. Asking price: $11M. What's your call?
      </p>

      {!vote ? (
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleVote("buy")}
            className="p-4 border-2 border-[#22C55E]/30 hover:border-[#22C55E] hover:bg-[#22C55E]/10 transition-all text-center group"
          >
            <div className="text-2xl mb-2">&#x1F4B0;</div>
            <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#22C55E]">BUY at $11M</div>
            <div className="text-xs text-[#64748B] mt-1">The upside is worth it</div>
          </button>
          <button
            onClick={() => handleVote("negotiate")}
            className="p-4 border-2 border-[#F97316]/30 hover:border-[#F97316] hover:bg-[#F97316]/10 transition-all text-center group"
          >
            <div className="text-2xl mb-2">&#x1F91D;</div>
            <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#F97316]">NEGOTIATE</div>
            <div className="text-xs text-[#64748B] mt-1">Counter at $4.5-5M</div>
          </button>
          <button
            onClick={() => handleVote("pass")}
            className="p-4 border-2 border-[#EF4444]/30 hover:border-[#EF4444] hover:bg-[#EF4444]/10 transition-all text-center group"
          >
            <div className="text-2xl mb-2">&#x1F6AB;</div>
            <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#EF4444]">WALK AWAY</div>
            <div className="text-xs text-[#64748B] mt-1">Too many red flags</div>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-[#2563EB] font-['JetBrains_Mono',monospace] mb-3">YOUR VOTE: {vote.toUpperCase()} — HERE'S HOW OTHERS VOTED</div>
          {[
            { key: "buy", label: "Buy at $11M", color: "#22C55E", count: results.buy },
            { key: "negotiate", label: "Negotiate Down", color: "#F97316", count: results.negotiate },
            { key: "pass", label: "Walk Away", color: "#EF4444", count: results.pass },
          ].map(item => (
            <div key={item.key}>
              <div className="flex justify-between text-sm mb-1">
                <span className={`${vote === item.key ? "text-[#F8FAFC] font-semibold" : "text-[#94A3B8]"}`}>
                  {item.label} {vote === item.key && "← You"}
                </span>
                <span className="text-[#64748B] font-['JetBrains_Mono',monospace] text-xs">
                  {Math.round((item.count / total) * 100)}%
                </span>
              </div>
              <div className="h-3 bg-[#1a2236] overflow-hidden">
                <div
                  className="h-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${(item.count / total) * 100}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
          <div className="text-xs text-[#475569] mt-2 font-['JetBrains_Mono',monospace]">
            {total} total votes
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ───
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showScript, setShowScript] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState<"slides" | "script" | "downloads" | "analytics">("slides");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index);
    }
  }, []);

  const nextSlide = useCallback(() => goToSlide(currentSlide + 1), [currentSlide, goToSlide]);
  const prevSlide = useCallback(() => goToSlide(currentSlide - 1), [currentSlide, goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, isFullscreen]);

  const currentScript = scriptSections.find(s => s.slideId === slides[currentSlide].id);

  // Fullscreen mode
  if (isFullscreen) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
        <img
          src={slides[currentSlide].imageUrl}
          alt={slides[currentSlide].title}
          className="max-w-full max-h-full object-contain"
        />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/70 backdrop-blur-sm px-6 py-3 border border-white/10">
          <button onClick={prevSlide} disabled={currentSlide === 0} className="p-2 text-white/70 hover:text-white disabled:opacity-30 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <span className="font-['JetBrains_Mono',monospace] text-sm text-white/60 min-w-[60px] text-center">
            {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <button onClick={nextSlide} disabled={currentSlide === slides.length - 1} className="p-2 text-white/70 hover:text-white disabled:opacity-30 transition-colors">
            <ChevronRight size={24} />
          </button>
          <div className="w-px h-6 bg-white/20 mx-2" />
          <button onClick={() => setIsFullscreen(false)} className="p-2 text-white/70 hover:text-white transition-colors">
            <Minimize2 size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-[#F8FAFC] font-['Inter',sans-serif] flex flex-col">
      {/* Top Progress Bar */}
      <div className="h-1 bg-[#1a2236] w-full fixed top-0 left-0 z-50">
        <div className="h-full bg-[#2563EB] transition-all duration-300 ease-out" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} />
      </div>

      {/* Header */}
      <header className="fixed top-1 left-0 right-0 z-40 bg-[#0a0f1a]/90 backdrop-blur-md border-b border-[#1e293b]">
        <div className="flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-[#1e293b] transition-colors">
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#2563EB]" />
              <span className="font-['Space_Grotesk',sans-serif] font-bold text-sm tracking-wider uppercase">GovCon Deal Analysis</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(["slides", "script", "analytics", "downloads"] as const).map(section => {
              const icons = { slides: Presentation, script: FileText, analytics: BarChart3, downloads: Download };
              const labels = { slides: "Slides", script: "Script", analytics: "Analysis", downloads: "Downloads" };
              const Icon = icons[section];
              return (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeSection === section ? "bg-[#2563EB] text-white" : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  <Icon size={14} className="inline mr-1.5" />
                  {labels[section]}
                </button>
              );
            })}
          </div>

          <div className="font-['JetBrains_Mono',monospace] text-xs text-[#64748B]">
            {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 pt-[60px]">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-56 fixed left-0 top-[60px] bottom-0 bg-[#0f1629] border-r border-[#1e293b] overflow-y-auto z-30">
            <div className="p-3">
              <div className="text-[10px] uppercase tracking-[3px] text-[#475569] font-semibold mb-3 font-['JetBrains_Mono',monospace]">Slide Index</div>
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  onClick={() => { goToSlide(index); setActiveSection("slides"); }}
                  className={`w-full text-left mb-2 transition-all group ${
                    currentSlide === index ? "ring-2 ring-[#2563EB]" : "ring-1 ring-[#1e293b] hover:ring-[#334155]"
                  }`}
                >
                  <div className="relative">
                    <img src={slide.imageUrl} alt={slide.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />
                    <div className={`absolute top-1 left-1 font-['JetBrains_Mono',monospace] text-[10px] px-1.5 py-0.5 ${
                      currentSlide === index ? "bg-[#2563EB] text-white" : "bg-black/60 text-white/70"
                    }`}>
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Main Area */}
        <main className={`flex-1 transition-all ${sidebarOpen ? "ml-56" : "ml-0"}`}>

          {/* ─── SLIDES VIEW ─── */}
          {activeSection === "slides" && (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-60px)] p-8">
              <div className="relative w-full max-w-[960px] aspect-[16/9] bg-[#0f1629] border border-[#1e293b] shadow-2xl shadow-black/50 group">
                <img src={slides[currentSlide].imageUrl} alt={slides[currentSlide].title} className="w-full h-full object-contain" />
                <button onClick={() => setIsFullscreen(true)} className="absolute top-3 right-3 p-2 bg-black/50 text-white/70 hover:text-white hover:bg-black/80 opacity-0 group-hover:opacity-100 transition-all">
                  <Maximize2 size={16} />
                </button>
              </div>

              <div className="flex items-center gap-6 mt-6">
                <button onClick={prevSlide} disabled={currentSlide === 0} className="p-3 bg-[#1a2236] hover:bg-[#2563EB] disabled:opacity-30 disabled:hover:bg-[#1a2236] transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`transition-all ${currentSlide === index ? "w-6 h-2 bg-[#2563EB]" : "w-2 h-2 bg-[#334155] hover:bg-[#475569]"}`}
                    />
                  ))}
                </div>
                <button onClick={nextSlide} disabled={currentSlide === slides.length - 1} className="p-3 bg-[#1a2236] hover:bg-[#2563EB] disabled:opacity-30 disabled:hover:bg-[#1a2236] transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>

              <button onClick={() => setShowScript(!showScript)} className="mt-4 text-xs text-[#64748B] hover:text-[#94A3B8] uppercase tracking-wider font-['JetBrains_Mono',monospace] transition-colors">
                {showScript ? "Hide Speaker Notes" : "Show Speaker Notes"}
              </button>

              {showScript && currentScript && (
                <div className="mt-4 max-w-[960px] w-full bg-[#0f1629] border border-[#1e293b] p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="font-['JetBrains_Mono',monospace] text-xs text-[#2563EB]">{currentScript.time}</div>
                    <div className="h-px flex-1 bg-[#1e293b]" />
                  </div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed whitespace-pre-line">{currentScript.script}</p>
                </div>
              )}
            </div>
          )}

          {/* ─── SCRIPT VIEW ─── */}
          {activeSection === "script" && (
            <div className="max-w-3xl mx-auto p-8">
              <div className="mb-8">
                <div className="text-[10px] uppercase tracking-[3px] text-[#475569] font-semibold font-['JetBrains_Mono',monospace] mb-2">Presentation Script</div>
                <h1 className="font-['Space_Grotesk',sans-serif] text-3xl font-bold">8-Minute Presentation Script</h1>
                <p className="text-[#94A3B8] mt-2">Bits & Giggles Technologies: A Case for Disciplined Acquisition</p>
              </div>

              {scriptSections.map((section) => {
                const slide = slides.find(s => s.id === section.slideId);
                return (
                  <div key={section.slideId} className="mb-8 group">
                    <div className="flex items-start gap-4 mb-3">
                      <button
                        onClick={() => { goToSlide(section.slideId - 1); setActiveSection("slides"); }}
                        className="flex-shrink-0 w-32 aspect-[16/9] ring-1 ring-[#1e293b] hover:ring-[#2563EB] transition-colors overflow-hidden"
                      >
                        <img src={slide?.imageUrl} alt={slide?.title} className="w-full h-full object-cover" loading="lazy" />
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-['JetBrains_Mono',monospace] text-xs text-[#2563EB]">Slide {String(section.slideId).padStart(2, "0")}</span>
                          <span className="font-['JetBrains_Mono',monospace] text-xs text-[#475569]">{section.time}</span>
                        </div>
                        <div className="font-['Space_Grotesk',sans-serif] font-bold text-lg">{slide?.title}</div>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#1e293b] pl-6 ml-16 group-hover:border-[#2563EB]/40 transition-colors">
                      <p className="text-sm text-[#CBD5E1] leading-relaxed whitespace-pre-line">{section.script}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── ANALYSIS / INTERACTIVE VIEW ─── */}
          {activeSection === "analytics" && (
            <div className="max-w-4xl mx-auto p-8">
              <div className="mb-8">
                <div className="text-[10px] uppercase tracking-[3px] text-[#475569] font-semibold font-['JetBrains_Mono',monospace] mb-2">Interactive Analysis</div>
                <h1 className="font-['Space_Grotesk',sans-serif] text-3xl font-bold">Deal Analysis Dashboard</h1>
                <p className="text-[#94A3B8] mt-2">Explore the data behind the deal analysis. All figures sourced from company financials.</p>
              </div>

              <div className="space-y-6">
                <ValuationTicker />
                <div className="grid grid-cols-2 gap-6">
                  <RevenueChart />
                  <DealScorecard />
                </div>
                <AudiencePoll />
              </div>

              {/* Key Metrics Bar */}
              <div className="mt-8 grid grid-cols-4 gap-4">
                {[
                  { label: "Annual Revenue", value: "$12.4M", sub: "FY 2025 projected" },
                  { label: "Adj. EBITDA", value: "$1.3M", sub: "10.5% margin" },
                  { label: "SDE", value: "$1.16M", sub: "After $600K owner pay" },
                  { label: "Cleared Staff", value: "36/44", sub: "TS/SCI w/ FSP" },
                ].map(metric => (
                  <div key={metric.label} className="bg-[#0f1629] border border-[#1e293b] p-4 text-center">
                    <div className="text-xs text-[#475569] uppercase tracking-wider font-['JetBrains_Mono',monospace] mb-1">{metric.label}</div>
                    <div className="font-['Space_Grotesk',sans-serif] font-black text-2xl text-[#2563EB]">{metric.value}</div>
                    <div className="text-xs text-[#64748B] mt-1">{metric.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── DOWNLOADS VIEW ─── */}
          {activeSection === "downloads" && (
            <div className="max-w-2xl mx-auto p-8">
              <div className="mb-8">
                <div className="text-[10px] uppercase tracking-[3px] text-[#475569] font-semibold font-['JetBrains_Mono',monospace] mb-2">Export & Download</div>
                <h1 className="font-['Space_Grotesk',sans-serif] text-3xl font-bold">Download Presentation Files</h1>
                <p className="text-[#94A3B8] mt-2">Download the full presentation in your preferred format.</p>
              </div>

              <div className="space-y-4">
                <a href={PDF_URL} download className="flex items-center gap-6 p-6 bg-[#0f1629] border border-[#1e293b] hover:border-[#2563EB]/50 transition-all group">
                  <div className="w-14 h-14 bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                    <FileText size={28} className="text-[#DC2626]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-['Space_Grotesk',sans-serif] font-bold text-lg group-hover:text-[#2563EB] transition-colors">PDF Format</div>
                    <div className="text-sm text-[#94A3B8] mt-1">Best for viewing, printing, and sharing. All 12 slides in a single document.</div>
                  </div>
                  <Download size={20} className="text-[#475569] group-hover:text-[#2563EB] transition-colors" />
                </a>

                <a href={PPTX_URL} download className="flex items-center gap-6 p-6 bg-[#0f1629] border border-[#1e293b] hover:border-[#2563EB]/50 transition-all group">
                  <div className="w-14 h-14 bg-[#F97316]/10 flex items-center justify-center flex-shrink-0">
                    <Presentation size={28} className="text-[#F97316]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-['Space_Grotesk',sans-serif] font-bold text-lg group-hover:text-[#2563EB] transition-colors">PowerPoint (PPTX)</div>
                    <div className="text-sm text-[#94A3B8] mt-1">Editable format for Microsoft PowerPoint and Google Slides.</div>
                  </div>
                  <Download size={20} className="text-[#475569] group-hover:text-[#2563EB] transition-colors" />
                </a>
              </div>

              {/* Presenter Info */}
              <div className="mt-12 bg-[#0f1629] border border-[#1e293b] p-8">
                <div className="flex items-center gap-6">
                  <img src={HEADSHOT_URL} alt="Jonathan Meyers" className="w-20 h-20 object-cover" />
                  <div>
                    <div className="font-['Space_Grotesk',sans-serif] font-bold text-xl">Jonathan Meyers</div>
                    <div className="text-sm text-[#94A3B8] mt-1">Sr. Systems Engineer, Amazon Web Services</div>
                    <div className="text-sm text-[#64748B] mt-1">jonm@solutionsbyjnm.com &middot; bETA DC 2026</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#1e293b] text-xs text-[#475569]">
                  In Partnership With <span className="text-[#94A3B8] font-semibold">New Majority Capital</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
