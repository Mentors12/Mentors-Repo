const Hero = () => (
  <section className="min-h-[100svh] bg-black relative flex items-center justify-center text-center overflow-hidden px-5 pt-[110px] pb-12 sm:pb-20">
    {/* Background YouTube video */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <iframe
        title="Hero background video"
        src="https://www.youtube.com/embed/sYCYlgK1fR4?autoplay=1&mute=1&controls=0&loop=1&playlist=sYCYlgK1fR4&modestbranding=1&playsinline=1&rel=0&showinfo=0&iv_load_policy=3&cc_load_policy=0&cc_lang_pref=en&hl=en&fs=0&disablekb=1"
        allow="autoplay; encrypted-media; picture-in-picture"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[100vh] min-w-full min-h-full border-0"
      />
    </div>
    {/* Dark veil to keep text readable */}
    <div className="absolute inset-0 bg-black/55 pointer-events-none" />
    {/* Reduced-opacity orange tint (kept, just lighter) */}
    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(13,13,13,0.55)_0%,rgba(26,10,0,0.45)_40%,rgba(45,18,0,0.45)_70%,rgba(13,13,13,0.55)_100%)] pointer-events-none" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,107,26,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,107,26,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
    <div className="absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,107,26,0.18)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

    <div className="relative z-10">
      <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/40 text-primary-light px-5 py-2 rounded-[50px] text-[13px] font-semibold tracking-wide mb-7 animate-fade-up">
        🎯 India's Trusted Mentorship Platform
      </div>

      <h1 className="font-display text-[clamp(44px,7vw,84px)] text-primary-foreground leading-[0.98] tracking-wide mb-2 animate-fade-up-1">
        LEARN.<br />
        <span className="text-primary">GROW.</span><br />
        <span className="text-accent">CONQUER.</span>
      </h1>

      <p className="text-white/60 text-[clamp(14px,1.8vw,17px)] max-w-[560px] mx-auto mt-4 mb-9 leading-relaxed font-light animate-fade-up-2">
        Your journey to academic excellence starts here. Join thousands of students growing with Vedant Mentors every day. 🌟
      </p>

      <div className="flex gap-3.5 justify-center flex-wrap animate-fade-up-3">
        <a href="#paid-courses" className="bg-primary text-primary-foreground px-9 py-3.5 rounded-[50px] font-bold text-[15px] no-underline inline-flex items-center gap-2 transition-all duration-300 shadow-[0_6px_24px_rgba(255,107,26,0.4)] hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(255,107,26,0.5)]">
          🔥 Explore Courses
        </a>
        <a href="#free-courses" className="bg-transparent text-primary-foreground px-9 py-3.5 rounded-[50px] font-semibold text-[15px] no-underline border-[1.5px] border-white/30 transition-all duration-300 hover:border-primary hover:text-primary">
          🎁 Free Resources
        </a>
      </div>

      <div className="flex justify-center gap-6 sm:gap-12 mt-10 sm:mt-16 animate-fade-up-4 flex-wrap">
        {[
          { num: "15 Lakh+", label: "Students" },
          { num: "10K+", label: "Enrolled" },
          { num: "20+", label: "Expert Courses" },
          { num: "900+", label: "Videos" },
          { num: "6+", label: "Years" },
        ].map((s) => (
          <div key={s.label} className="text-center min-w-[80px]">
            <div className="font-display text-[28px] sm:text-[42px] text-primary leading-none">{s.num}</div>
            <div className="text-[11px] sm:text-[12px] text-white/50 tracking-wider uppercase mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
