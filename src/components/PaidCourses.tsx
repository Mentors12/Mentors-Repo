type Course = { cat: string; name: string; desc: string; price: string; badge: string; image: string; link?: string; buttons?: { btn: string; link: string }[] };

const courseSections: { title: string; courses: Course[] }[] = [
  {
    title: "ISC 11TH - SCIENCE YODDHA BATCH 2027",
    courses: [
      {
        cat: "ISC Class 11th Science",
        name: "YODDHA 2027 — Supreme 2.0 Batch",
        desc: "The ultimate warrior batch for ISC Class 11th Science students with full syllabus coverage, live classes, doubt sessions and tests.",
        price: "₹8,999",
        badge: "⭐ SUPREME 2.0",
        image: "https://i.postimg.cc/gjJTH9Ft/SUPREME-BATCH-(5).png",
        link: "https://www.vedantlearning.in/courses/815075",
      },
      {
        cat: "ISC Class 11th Science",
        name: "YODDHA 2027 — Pro 2.0 Batch",
        desc: "A focused pro-level batch for ISC Class 11th Science with core concepts, practice sheets and strategic guidance.",
        price: "₹5,999",
        badge: "PRO 2.0",
        image: "https://i.postimg.cc/xjx7TdLM/PRO-BATCH-(4).png",
        link: "https://www.vedantlearning.in/courses/812503",
      },
    ],
  },
  {
    title: "ISC 11TH - COMMERCE TITANS BATCH 2027",
    courses: [
      {
        cat: "ISC Class 11th Commerce",
        name: "Titans Full Batch",
        desc: "Complete ISC Class 11 Commerce preparation for Accounts, Economics and Business Studies.",
        price: "₹9,999",
        badge: "TITANS",
        image: "https://i.postimg.cc/VsJPTSQB/TITANS-ACCOUNTS-ECONOMICS-AND-BUSINESS-STUDIES.png",
        link: "https://www.vedantlearning.in/courses/829947?mainCategory=0&subCatList=%5B365650%5D",
      },
      {
        cat: "ISC Class 11th Commerce",
        name: "Titans Accounts Batch Only",
        desc: "Dedicated Accounts preparation batch for ISC Class 11 Commerce students.",
        price: "₹4,999",
        badge: "ACCOUNTS",
        image: "https://i.postimg.cc/9XDHS45G/TITANS-(1)-ACCOUNTS.png",
        link: "https://www.vedantlearning.in/courses/829957?mainCategory=0&subCatList=%5B365650%5D",
      },
      {
        cat: "ISC Class 11th Commerce",
        name: "Titans Economics Batch Only",
        desc: "Subject-focused Economics batch for Class 11 Commerce students.",
        price: "₹4,999",
        badge: "ECONOMICS",
        image: "https://i.postimg.cc/pVmM79bJ/TITANS-(2)-ECONOMICS.png",
        link: "https://www.vedantlearning.in/courses/829958?mainCategory=0&subCatList=%5B365650%5D",
      },
      {
        cat: "ISC Class 11th Commerce",
        name: "Titans Business Studies Batch Only",
        desc: "Subject-focused Business Studies batch for Class 11 Commerce students.",
        price: "₹4,999",
        badge: "BUSINESS",
        image: "https://i.postimg.cc/MZgJ8Wqf/TITANS-(3)-BUSINESS.png",
        link: "https://www.vedantlearning.in/courses/829962?mainCategory=0&subCatList=%5B365650%5D",
      },
    ],
  },
  {
    title: "ICSE CLASS 10TH - ACHIEVERS 2027",
    courses: [
      {
        cat: "ICSE Class 10th",
        name: "ICSE Achievers Pro Batch 2027",
        desc: "Focused ICSE Class 10 board batch with structured syllabus coverage, practice and mentor support.",
        price: "₹5,499",
        badge: "ACHIEVERS PRO",
        image: "https://i.postimg.cc/qvSjLj9j/ICSE-ACHIEVERS.png",
        buttons: [
          { btn: "Buy Now · 91960 19535", link: "https://wa.me/919196019535" },
          { btn: "Buy Now · 91960 14107", link: "https://wa.me/919196014107" },
        ],
      },
      {
        cat: "ICSE Class 10th",
        name: "ICSE Achievers Infinity Batch 2027",
        desc: "The full-power Achievers batch — complete ICSE Class 10 preparation with tests, doubt solving and mentorship.",
        price: "₹9,499",
        badge: "ACHIEVERS INFINITY",
        image: "https://i.postimg.cc/DwHBgBt5/ICSE-ACHIEVERS-(1).png",
        buttons: [
          { btn: "Buy Now · 91960 14107", link: "https://wa.me/919196014107" },
          { btn: "Buy Now · 91960 19535", link: "https://wa.me/919196019535" },
        ],
      },
    ],
  },
];

import SmartImage from "@/components/SmartImage";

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
      <div className="space-y-14">
        {courseSections.map((section) => (
          <div key={section.title}>
            <h3 className="font-display text-[clamp(28px,4vw,42px)] text-primary-foreground tracking-wide mb-6 border-l-4 border-primary pl-4">
              {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.courses.map((c) => (
                <div
                  key={c.name}
                  className="bg-dark2 border border-primary/[0.12] rounded-[18px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_48px_hsl(var(--primary)/0.15)]"
                >
                  <div className="aspect-video overflow-hidden relative bg-secondary">
                <SmartImage
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-3.5 left-3.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[20px] tracking-wide">
                  {c.badge}
                </span>
                  </div>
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
                {c.buttons ? (
                  <div className="flex flex-col gap-1.5 items-end">
                    {c.buttons.map((b) => (
                      <a
                        key={b.link}
                        href={b.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground no-underline px-[16px] py-[8px] rounded-[30px] text-[12px] font-semibold transition-all duration-300 hover:bg-primary-dark whitespace-nowrap"
                      >
                        {b.btn}
                      </a>
                    ))}
                  </div>
                ) : (
                  <a
                    href={c.link ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground no-underline px-[22px] py-[9px] rounded-[30px] text-[13px] font-semibold transition-all duration-300 hover:bg-primary-dark"
                  >
                    View Details
                  </a>
                )}
              </div>
            </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PaidCourses;
