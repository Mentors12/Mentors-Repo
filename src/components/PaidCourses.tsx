const courses = [
  { cat: "ISC Class 11th", name: "YODDHA 2027 — Supreme Batch", desc: "The ultimate warrior batch for ISC Class 11th students. Full syllabus coverage with live classes, doubt sessions & tests.", meta: ["📚 All Subjects", "🎥 Live + Recorded", "📝 Full Tests"], price: "₹5,999", orig: "₹8,999", badge: "⭐ SUPREME", thumb: "fire", label: "YODDHA" },
  { cat: "ISC Class 11th", name: "YODDHA 2027 — Pro Batch", desc: "A focused pro-level batch for ISC Class 11th. Core concepts, practice sheets, and strategic guidance.", meta: ["📚 Core Subjects", "🎥 Recorded", "📝 Weekly Tests"], price: "₹3,999", orig: "₹5,999", badge: "PRO", thumb: "royal", label: "YODDHA" },
  { cat: "ISC Class 12th", name: "YODDHA 2026 — Board Mastery Batch", desc: "Comprehensive Class 12th ISC board preparation with past-paper analysis and expert mentorship.", meta: ["📚 All Subjects", "🎥 Live Classes", "📋 Board Focus"], price: "₹4,999", orig: "₹7,499", badge: "NEW", thumb: "green", label: "ISC 12" },
  { cat: "ISC Mathematics", name: "Math Conqueror — Advanced Batch", desc: "Deep-dive into ISC Mathematics with 200+ practice problems, shortcuts and board-focused strategy sessions.", meta: ["📐 200+ Problems", "🎥 Recorded", "📊 Topic Tests"], price: "₹2,499", orig: "₹3,999", badge: "POPULAR", thumb: "gold", label: "MATHS" },
  { cat: "ISC Science Combo", name: "Physics + Chemistry Mega Batch", desc: "Master Physics and Chemistry together in one power-packed combo batch with dedicated doubt-clearing sessions.", meta: ["⚗️ Phy + Chem", "🎥 Live + Recorded", "🧪 Lab Theory"], price: "₹4,499", orig: "₹6,999", badge: "COMBO", thumb: "crimson", label: "SCIENCE" },
  { cat: "All Classes", name: "Vedant Elite — 1-on-1 Mentorship", desc: "Personalised one-on-one mentorship sessions with expert faculty. Tailored study plans and weekly reviews.", meta: ["👤 1-on-1", "🗓️ Flexible Schedule", "📈 Personalised"], price: "₹999/session", orig: "", badge: "ELITE", thumb: "teal", label: "ELITE" },
];

const thumbGradients: Record<string, string> = {
  fire: "bg-[linear-gradient(135deg,#1a0800,#3d1200,#ff4400)]",
  royal: "bg-[linear-gradient(135deg,#0a0a2e,#1a1a5e,#3030aa)]",
  green: "bg-[linear-gradient(135deg,#001a0d,#003d1a,#00aa44)]",
  gold: "bg-[linear-gradient(135deg,#1a1000,#3d2a00,#cc8800)]",
  crimson: "bg-[linear-gradient(135deg,#1a0006,#3d0012,#cc0033)]",
  teal: "bg-[linear-gradient(135deg,#001a1a,#003d3d,#00aaaa)]",
};

const PaidCourses = () => (
  <section id="paid-courses" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">🔥 Premium Batches</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          PAID <span className="text-primary">COURSES</span>
        </h2>
        <p className="text-white/50 text-[15px] max-w-[520px] mx-auto leading-relaxed">
          Structured, result-driven batches crafted by top educators. Pick your battle plan and conquer your exams.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c) => (
          <div key={c.name} className="bg-dark2 border border-primary/[0.12] rounded-[18px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_48px_rgba(255,107,26,0.15)]">
            <div className={`h-40 flex items-center justify-center relative overflow-hidden font-display text-[44px] text-white/[0.08] tracking-[4px] ${thumbGradients[c.thumb]}`}>
              {c.label}
              <span className="absolute top-3.5 left-3.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[20px] tracking-wide">{c.badge}</span>
            </div>
            <div className="p-[22px]">
              <div className="text-[11px] text-primary font-bold uppercase tracking-wider mb-2">{c.cat}</div>
              <div className="text-[17px] font-bold text-primary-foreground leading-snug mb-2">{c.name}</div>
              <p className="text-[13px] text-white/45 mb-4 leading-relaxed">{c.desc}</p>
              <div className="flex gap-4 text-[12px] text-white/35 mb-4">
                {c.meta.map((m) => <span key={m} className="flex items-center gap-1">{m}</span>)}
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div className="font-display text-[26px] text-primary">
                  {c.orig && <small className="text-[14px] text-white/25 font-sans line-through mr-1.5">{c.orig}</small>}
                  {c.price}
                </div>
                <button className="bg-primary text-primary-foreground border-none px-[22px] py-[9px] rounded-[30px] text-[13px] font-semibold cursor-pointer transition-all duration-300 hover:bg-primary-dark">
                  {c.label === "ELITE" ? "Book Now" : "Enroll Now"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PaidCourses;
