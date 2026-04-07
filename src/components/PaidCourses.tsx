const courses = [
  {
    cat: "ISC Class 11th",
    name: "YODDHA 2027 — Supreme Batch",
    desc: "The ultimate warrior batch for ISC Class 11th students. Full syllabus coverage with live classes, doubt sessions & tests.",
    price: "₹5,999",
    badge: "⭐ SUPREME",
    image: "https://i.postimg.cc/34s13cw2/SUPREME_BATCH_(5).png",
    link: "https://www.vedantlearning.in/courses/815075",
  },
  {
    cat: "ISC Class 11th",
    name: "YODDHA 2027 — Pro Batch",
    desc: "A focused pro-level batch for ISC Class 11th. Core concepts, practice sheets, and strategic guidance.",
    price: "₹3,999",
    badge: "PRO",
    image: "https://i.postimg.cc/vDnX0bqZ/PRO_BATCH_(4).png",
    link: "https://www.vedantlearning.in/courses/812503",
  },
  {
    cat: "ICSE Class 10th",
    name: "Rankers Basic — ICSE Class 10",
    desc: "ICSE Class 10 Rankers Basic Course — structured preparation for board success.",
    price: "₹3,999",
    badge: "RANKERS",
    image: "",
    link: "https://saviouroficse.in/courses/74-rankers-basic",
  },
  {
    cat: "ICSE Class 10th",
    name: "Rankers PRO — ICSE Class 10",
    desc: "ICSE Class 10 Rankers PRO Course — advanced preparation with in-depth coverage.",
    price: "₹7,499",
    badge: "PRO",
    image: "",
    link: "https://saviouroficse.in/courses/75-rankers-pro",
  },
  {
    cat: "ICSE Class 9th",
    name: "Champions Basic — ICSE Class 9",
    desc: "ICSE Class 9 Champions Basic Course — build a strong foundation early.",
    price: "₹3,999",
    badge: "CHAMPIONS",
    image: "",
    link: "https://saviouroficse.in/courses/77-champions-basic",
  },
  {
    cat: "ICSE Class 9th",
    name: "Champions PRO — ICSE Class 9",
    desc: "ICSE Class 9 Champions PRO Course — comprehensive and advanced preparation.",
    price: "₹7,499",
    badge: "PRO",
    image: "",
    link: "https://saviouroficse.in/courses/78-champions-pro",
  },
];

const placeholderGradients = [
  "bg-[linear-gradient(135deg,#1a0800,#3d1200,#ff9d00)]",
  "bg-[linear-gradient(135deg,#0a0a2e,#1a1a5e,#3030aa)]",
  "bg-[linear-gradient(135deg,#001a0d,#003d1a,#00aa44)]",
  "bg-[linear-gradient(135deg,#1a1000,#3d2a00,#cc8800)]",
  "bg-[linear-gradient(135deg,#1a0006,#3d0012,#cc0033)]",
  "bg-[linear-gradient(135deg,#001a1a,#003d3d,#00aaaa)]",
];

const PaidCourses = () => (
  <section id="paid-courses" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">
          🔥 Premium Batches
        </span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          PAID <span className="text-primary">COURSES</span>
        </h2>
        <p className="text-white/50 text-[15px] max-w-[520px] mx-auto leading-relaxed">
          Structured, result-driven batches crafted by top educators. Pick your battle plan and conquer your exams.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c, i) => (
          <div
            key={c.name}
            className="bg-dark2 border border-primary/[0.12] rounded-[18px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_48px_rgba(255,157,0,0.15)]"
          >
            {c.image ? (
              <div className="h-40 overflow-hidden relative">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[20px] tracking-wide">
                  {c.badge}
                </span>
              </div>
            ) : (
              <div
                className={`h-40 flex items-center justify-center relative overflow-hidden font-display text-[44px] text-white/[0.08] tracking-[4px] ${placeholderGradients[i % placeholderGradients.length]}`}
              >
                {c.badge}
                <span className="absolute top-3.5 left-3.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[20px] tracking-wide">
                  {c.badge}
                </span>
              </div>
            )}
            <div className="p-[22px]">
              <div className="text-[11px] text-primary font-bold uppercase tracking-wider mb-2">
                {c.cat}
              </div>
              <div className="text-[17px] font-bold text-primary-foreground leading-snug mb-2">
                {c.name}
              </div>
              <p className="text-[13px] text-white/45 mb-4 leading-relaxed">
                {c.desc}
              </p>
              <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div className="font-display text-[26px] text-primary">
                  {c.price}
                </div>
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground no-underline px-[22px] py-[9px] rounded-[30px] text-[13px] font-semibold transition-all duration-300 hover:bg-primary-dark"
                >
                  View Details
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PaidCourses;
