const channels = [
  { name: "Vedant Mentors ISC 11th & 12th", sub: "ISC Board", href: "https://www.youtube.com/channel/UCMQAFB6VQZwb8XLI4cIjb3A" },
  { name: "Vedant Mentors ICSE", sub: "ICSE Board", href: "https://www.youtube.com/channel/UCC4g3ZYD_50dqrYckUWC69g" },
  { name: "Vedant Mentors CBSE 9th & 10th", sub: "CBSE Board", href: "https://www.youtube.com/channel/UCC4g3ZYD_50dqrYckUWC69g" },
  { name: "Vedant Mentors Class 8th", sub: "Class 8th", href: "https://www.youtube.com/@VedantMentorsClass8th" },
  { name: "Vedant Mentors U.P Board", sub: "Class 9th & 10th", href: "https://www.youtube.com/@Vedantmentors-UPBoard" },
];

const collabs = [
  { name: "Clarify Knowledge", sub: "ICSE Class 9th & 10th", href: "https://www.youtube.com/@ClarifyKnowledge" },
  { name: "ICSE Saviours", sub: "ICSE Class 9th & 10th", href: "https://www.youtube.com/@ICSESaviours2026" },
];

const YouTube = () => (
  <section id="youtube" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      {/* Channels */}
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-red-500/[0.12] border border-red-500/25 text-red-400 px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">▶️ YouTube</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          OUR <span className="text-primary">CHANNELS</span>
        </h2>
        <p className="text-white/45 text-[15px] max-w-[520px] mx-auto leading-relaxed">Free knowledge, anytime, anywhere. Subscribe to our channels for daily learning content.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mb-16">
        {channels.map((ch) => (
          <a key={ch.name} href={ch.href} target="_blank" rel="noopener noreferrer" className="bg-dark2 border border-white/[0.06] rounded-[16px] p-7 text-center transition-all duration-300 no-underline block hover:border-red-500 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(255,0,0,0.15)] group">
            <div className="w-16 h-16 bg-red-500/[0.12] rounded-full flex items-center justify-center text-[26px] mx-auto mb-3.5 transition-all duration-300 group-hover:bg-red-500">▶️</div>
            <div className="text-[13px] font-semibold text-primary-foreground mb-1 leading-tight">{ch.name}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{ch.sub}</div>
          </a>
        ))}
      </div>

      {/* Collabs */}
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 bg-primary/[0.12] border border-primary/25 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">🤝 Collaborations</span>
        <h2 className="font-display text-[clamp(28px,4vw,42px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          OUR <span className="text-primary">COLLAB CHANNELS</span>
        </h2>
      </div>
      <div className="flex gap-5 justify-center flex-wrap">
        {collabs.map((ch) => (
          <a key={ch.name} href={ch.href} target="_blank" rel="noopener noreferrer" className="bg-dark2 border border-white/[0.06] rounded-[16px] p-7 text-center transition-all duration-300 no-underline block hover:border-primary hover:-translate-y-1 hover:shadow-[0_12px_32px_hsl(var(--primary)/0.2)] group min-w-[200px] max-w-[240px]">
            <div className="w-16 h-16 bg-primary/[0.12] rounded-full flex items-center justify-center text-[26px] mx-auto mb-3.5 transition-all duration-300 group-hover:bg-primary">🤝</div>
            <div className="text-[13px] font-semibold text-primary-foreground mb-1 leading-tight">{ch.name}</div>
            <div className="text-[11px] text-muted-foreground mt-1">{ch.sub}</div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default YouTube;
