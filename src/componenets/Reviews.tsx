const reviews = [
  { stars: 5, text: "BackBenchers 2.0 One Shot Series on YouTube made last-minute revision simple, fast and confidence-building.", name: "YouTube Student", course: "BackBenchers 2.0 One Shot Series", initial: "B" },
  { stars: 5, text: "Boards Saviours Batch 2026 on the app gave clear lectures, regular practice and proper exam direction.", name: "App Student", course: "Boards Saviours Batch 2026", initial: "S" },
  { stars: 5, text: "Boards Saviours Batch 2026 helped me stay consistent with chapter-wise planning and doubt support.", name: "ICSE Student", course: "Boards Saviours Batch 2026", initial: "I" },
  { stars: 5, text: "Boards Saviours Batch 2026 is perfect for serious board preparation with structured notes and tests.", name: "Board Aspirant", course: "Boards Saviours Batch 2026", initial: "A" },
  { stars: 5, text: "Boards Saviours Batch 2026 on the app made every subject easier to revise before exams.", name: "Class 10 Student", course: "Boards Saviours Batch 2026", initial: "C" },
  { stars: 5, text: "Sure Shot Sample Paper on the app gave me exam-level practice and helped me understand important question patterns.", name: "Practice Student", course: "Sure Shot Sample Paper", initial: "P" },
  { stars: 5, text: "Previous Year Questions Series on YouTube helped me revise smartly and understand how board questions are asked.", name: "YouTube Learner", course: "Previous Year Questions Series", initial: "Y" },
];

const Reviews = () => (
  <section id="reviews" className="py-[90px] px-6 bg-background">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">💬 Testimonials</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
          WHAT STUDENTS <span className="text-primary">SAY</span>
        </h2>
        <p className="text-muted-foreground text-[15px] max-w-[520px] mx-auto leading-relaxed">Real stories from real warriors who chose Vedant Mentors.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
        {reviews.map((r) => (
          <div key={r.name} className="bg-card rounded-[18px] p-[26px] border-[1.5px] border-foreground/[0.06] transition-all duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(255,107,26,0.1)] hover:border-primary/30">
            <div className="text-[#FFC107] text-[16px] mb-3 tracking-[2px]">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
            <p className="text-[14px] text-foreground/70 leading-relaxed mb-5 italic">"{r.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-[42px] h-[42px] rounded-full bg-[linear-gradient(135deg,hsl(22,100%,55%),hsl(22,100%,43%))] flex items-center justify-center text-[16px] font-extrabold text-primary-foreground shrink-0">{r.initial}</div>
              <div>
                <div className="text-[14px] font-bold text-foreground">{r.name}</div>
                <div className="text-[12px] text-muted-foreground">{r.course}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
