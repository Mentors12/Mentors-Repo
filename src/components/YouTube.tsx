const channels = [
  { name: "Vedant Mentors", sub: "Main Channel" },
  { name: "Vedant Maths", sub: "Mathematics" },
  { name: "Vedant Science", sub: "Phy / Chem / Bio" },
  { name: "Vedant Shorts", sub: "Quick Concepts" },
  { name: "Vedant Live", sub: "Live Sessions" },
];

const YouTube = () => (
  <section id="youtube" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-red-500/[0.12] border border-red-500/25 text-red-400 px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">▶️ YouTube</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          OUR <span className="text-primary">CHANNELS</span>
        </h2>
        <p className="text-white/45 text-[15px] max-w-[520px] mx-auto leading-relaxed">Free knowledge, anytime, anywhere. Subscribe to our channels for daily learning content.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {channels.map((ch) => (
          <a key={ch.name} href="#" className="bg-dark2 border border-white/[0.06] rounded-[16px] p-7 text-center transition-all duration-300 no-underline block hover:border-red-500 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(255,0,0,0.15)] group">
            <div className="w-16 h-16 bg-red-500/[0.12] rounded-full flex items-center justify-center text-[26px] mx-auto mb-3.5 transition-all duration-300 group-hover:bg-red-500">▶️</div>
            <div className="text-[14px] font-semibold text-primary-foreground mb-1">{ch.name}</div>
            <div className="text-[12px] text-muted-foreground">{ch.sub}</div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default YouTube;
