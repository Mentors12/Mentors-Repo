import SmartImage from "@/components/SmartImage";

const FREE_LINK = "https://www.vedantlearning.in/courses/796064";
const freeItems = [
  { tag: "ICSE Class 10th", name: "Previous Year Questions", desc: "Board-focused previous year question series for ICSE Class 10 preparation.", image: "https://i.postimg.cc/y8BxhhJn/PREVIOUS-YEARS-QUESTION.jpg", btn: "Enroll Now", link: "https://youtube.com/playlist?list=PLs8Zf50Ft0zmqWZ8pd27iS0X9SKwwU0BQ&si=ASvlXFBj4MZyjrG2" },
  { tag: "ICSE Class 10th", name: "Most Expected Questions", desc: "High-priority expected questions playlist for final board revision.", image: "https://i.postimg.cc/Z5ZnPP9H/MOST-EXPECTED-QUESTION.jpg", btn: "Enroll Now", link: "https://youtube.com/playlist?list=PLs8Zf50Ft0znsvHKrlAFyABtKGB_6YHfd&si=Ith6dtWe1BlHs0lR" },
  { tag: "ICSE Class 10th", name: "Multiple Choice Questions", desc: "MCQ practice playlist designed for quick concept checks and exam confidence.", image: "https://i.postimg.cc/wBJ3pWmH/MULTIPLE-CHOICE-QUESTIONS.jpg", btn: "Enroll Now", link: "https://youtube.com/playlist?list=PLs8Zf50Ft0znGw1_VWgHWw35D1J5jw5AB&si=XtS1E7LgYPta_-gx" },
  { tag: "Class 9th, 10th & 11th", name: "Backbenchers Series 2027", desc: "Special series for ICSE/ISC Class 9th, 10th & 11th — built for backbenchers ready to top.", image: "https://i.postimg.cc/mkhMkyK1/ISC-ICSE-SYLLABUS-WILL-BE-TOUGH-(1).png", btn: "Enroll Now", link: FREE_LINK },
  {
    tag: "ICSE & ISC 2027",
    name: "ICSE & ISC Specimen Paper 2027 by CISCE",
    desc: "Official CISCE specimen question papers for ICSE Class X and ISC Class XII 2027.",
    image: "https://i.postimg.cc/0yVWz3kX/RIYA-MAAM-GYAN.png",
    buttons: [
      { btn: "Download for ICSE", link: "https://cisce.org/specimen-question-papers-icse-class-x-2027/" },
      { btn: "Download for ISC", link: "https://cisce.org/specimen-question-papers-isc-class-xii-2027/" },
    ],
  },
];

type FreeItem = { tag: string; name: string; desc: string; image: string; btn?: string; link?: string; buttons?: { btn: string; link: string }[] };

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(freeItems as FreeItem[]).map((f) => (
          <div key={f.name} className="bg-card rounded-[18px] overflow-hidden border-[1.5px] border-foreground/[0.06] transition-all duration-300 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(29,185,84,0.15)] hover:border-accent">
            <div className="aspect-video overflow-hidden bg-muted">
              <SmartImage src={f.image} alt={f.name} loading="lazy" className="w-full h-full object-contain" />
            </div>
            <div className="p-[18px]">
              <span className="inline-block bg-accent/10 text-accent-dark text-[11px] font-bold px-2.5 py-[3px] rounded-[20px] tracking-wide uppercase mb-2">{f.tag}</span>
              <div className="text-[16px] font-bold text-foreground mb-1.5 leading-snug">{f.name}</div>
              <p className="text-[13px] text-muted-foreground mb-4 leading-relaxed">{f.desc}</p>
              {f.buttons ? (
                <div className="flex flex-col gap-2">
                  <span className="font-display text-[22px] text-accent">FREE</span>
                  <div className="flex flex-wrap gap-2">
                    {f.buttons.map((b) => (
                      <a key={b.btn} href={b.link} target="_blank" rel="noopener noreferrer" className="bg-accent text-accent-foreground no-underline px-[16px] py-[9px] rounded-[30px] text-[12px] font-semibold transition-all duration-300 hover:bg-accent-dark">{b.btn}</a>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="font-display text-[22px] text-accent">FREE</span>
                  <a href={f.link} target="_blank" rel="noopener noreferrer" className="bg-accent text-accent-foreground no-underline px-[22px] py-[9px] rounded-[30px] text-[13px] font-semibold transition-all duration-300 hover:bg-accent-dark">{f.btn}</a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FreeCourses;
