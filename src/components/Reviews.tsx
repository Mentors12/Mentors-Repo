const reviews = [
  { stars: 5, text: "YODDHA Supreme Batch completely changed my approach to ISC exams. The live sessions are incredibly engaging and the test series is spot on. Scored 94% in my boards!", name: "Aryan Sharma", course: "YODDHA 2026 — Supreme Batch", initial: "A" },
  { stars: 5, text: "The Chemistry Formula Bank (free resource) alone saved my boards. These teachers genuinely care. The Pro Batch is totally worth every rupee — structured and focused.", name: "Priya Mehta", course: "YODDHA 2026 — Pro Batch", initial: "P" },
  { stars: 5, text: "Joined the Telegram community first — free content was so good I upgraded to the paid batch. Best decision of my Class 11. The doubt sessions are pure gold!", name: "Rishi Gupta", course: "Math Conqueror Batch", initial: "R" },
  { stars: 4, text: "Physics + Chemistry Mega Batch is incredibly comprehensive. I was weak in Phy earlier but now I can tackle any problem. The recorded videos are always available for revision.", name: "Sneha Verma", course: "Physics + Chemistry Mega Batch", initial: "S" },
  { stars: 5, text: "The 1-on-1 Elite mentorship was a game-changer for me. Having a personal mentor review my progress every week gave me the confidence I needed for the boards.", name: "Kabir Singh", course: "Vedant Elite — 1-on-1", initial: "K" },
  { stars: 5, text: "I followed the YouTube channel before joining. The free Biology notes are incredible. Vedant Mentors believes in giving first. Absolutely trust this platform!", name: "Tanya Bose", course: "Free Resources + Pro Batch", initial: "T" },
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
