const freeItems = [
  { icon: "📐", tag: "Mathematics", name: "ISC Maths Class 11 — Basics Crash Course", desc: "Foundational concepts covering Sets, Relations, Trigonometry, and more.", bg: "bg-[linear-gradient(135deg,#e8f5e9,#c8e6c9)]", btn: "Access Now" },
  { icon: "⚗️", tag: "Chemistry", name: "Chemistry Formula Bank — Class 11 & 12", desc: "All key formulas, equations and reaction mechanisms compiled in one downloadable PDF.", bg: "bg-[linear-gradient(135deg,#fff3e0,#ffe0b2)]", btn: "Download" },
  { icon: "🔬", tag: "Physics", name: "Physics Concept Videos — Mechanics Module", desc: "10-video free series covering Newton's Laws, Motion, and Energy.", bg: "bg-[linear-gradient(135deg,#e3f2fd,#bbdefb)]", btn: "Watch Now" },
  { icon: "📝", tag: "Biology", name: "Biology Short Notes — Class 12 Board Focus", desc: "Concise, examiner-focused notes for all major Biology chapters.", bg: "bg-[linear-gradient(135deg,#fce4ec,#f8bbd0)]", btn: "Download" },
];

const FreeCourses = () => (
  <section id="free-courses" className="py-[90px] px-6 bg-background">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">🎁 100% Free</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
          FREE <span className="text-primary">RESOURCES</span>
        </h2>
        <p className="text-muted-foreground text-[15px] max-w-[520px] mx-auto leading-relaxed">Start your journey without spending a rupee. Quality content, zero cost.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {freeItems.map((f) => (
          <div key={f.name} className="bg-card rounded-[18px] overflow-hidden border-[1.5px] border-foreground/[0.06] transition-all duration-300 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(29,185,84,0.15)] hover:border-accent">
            <div className={`h-[140px] flex items-center justify-center text-[40px] ${f.bg}`}>{f.icon}</div>
            <div className="p-[18px]">
              <span className="inline-block bg-accent/10 text-accent-dark text-[11px] font-bold px-2.5 py-[3px] rounded-[20px] tracking-wide uppercase mb-2">{f.tag}</span>
              <div className="text-[16px] font-bold text-foreground mb-1.5 leading-snug">{f.name}</div>
              <p className="text-[13px] text-muted-foreground mb-4 leading-relaxed">{f.desc}</p>
              <div className="flex items-center justify-between">
                <span className="font-display text-[22px] text-accent">FREE</span>
                <button className="bg-accent text-accent-foreground border-none px-[22px] py-[9px] rounded-[30px] text-[13px] font-semibold cursor-pointer transition-all duration-300 hover:bg-accent-dark">{f.btn}</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FreeCourses;
