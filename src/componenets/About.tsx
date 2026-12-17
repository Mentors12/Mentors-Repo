const About = () => (
  <section id="about" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">🏆 About Us</span>
          <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground text-left">
            WHO ARE <span className="text-primary">VEDANT MENTORS?</span>
          </h2>
          <p className="text-white/55 text-[15px] leading-relaxed mb-4">
            Vedant Mentors Online is a leading online education platform providing high-quality academic coaching for Classes 8 to 12. We offer expert guidance for ICSE, ISC, U.P and CBSE students, helping them build strong conceptual foundations and achieve academic excellence.
          </p>
          <p className="text-white/55 text-[15px] leading-relaxed mb-4">
            Using modern teaching methodologies, we make learning interactive, effective, and student-friendly. Vedant Mentors Online has consistently delivered outstanding academic results and supported hundreds of students in reaching their goals.
          </p>
          <p className="text-white/55 text-[15px] leading-relaxed mb-4">
            Our structured online courses are designed to provide comprehensive subject coverage, personalized mentorship, and result-oriented learning for Classes 8, 9, 10, 11, and 12.
          </p>
          <div className="grid grid-cols-2 gap-5 mt-9">
            {[
              { num: "15 Lakh+", label: "Students" },
              { num: "20+", label: "Expert Courses" },
              { num: "900+", label: "Videos" },
              { num: "6+", label: "Years Experience" },
            ].map((s) => (
              <div key={s.label} className="bg-primary/[0.08] border border-primary/20 rounded-[14px] p-[22px]">
                <div className="font-display text-[38px] text-primary leading-none">{s.num}</div>
                <div className="text-[13px] text-white/45 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[linear-gradient(135deg,rgba(255,107,26,0.1),rgba(29,185,84,0.1))] rounded-3xl border border-primary/20 p-11 relative overflow-hidden">
          <div className="font-display text-5xl text-primary-foreground leading-[1.05]">
            LEARN.<br /><span className="text-primary">COMPETE.</span><br />WIN.
          </div>
          <p className="text-white/55 text-[15px] leading-relaxed mt-4">We are warriors of education. Every class, every test, every doubt — solved together.</p>
          <div className="flex flex-wrap gap-2.5 mt-6">
            {["📚 ISC Board", "📘 ICSE Board", "🎓 CBSE Board", "🏅 Top Faculty", "🔴 Live Classes", "📊 Test Series", "🤝 Doubt Support", "📱 Mobile Friendly", "🎯 Result Focused", "🆓 Free Resources"].map((tag) => (
              <span key={tag} className="bg-white/[0.06] text-white/70 px-4 py-2 rounded-[30px] text-[13px] border border-white/10">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
