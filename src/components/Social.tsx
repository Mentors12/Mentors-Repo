const Social = () => (
  <section id="social" className="py-[90px] px-6 bg-background">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">🌐 Community</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
          JOIN OUR <span className="text-primary">COMMUNITY</span>
        </h2>
        <p className="text-muted-foreground text-[15px] max-w-[520px] mx-auto leading-relaxed">Stay updated, ask doubts, and connect with thousands of fellow learners.</p>
      </div>
      <div className="flex gap-6 justify-center flex-wrap max-w-[800px] mx-auto">
        {[
          { icon: "✈️", name: "Telegram", handle: "@VedantMentors", btn: "Join Channel", color: "hover:border-[#29b6f6] hover:shadow-[0_14px_40px_rgba(41,182,246,0.2)]", btnBg: "bg-[#29b6f6]" },
          { icon: "📸", name: "Instagram", handle: "@vedantmentors", btn: "Follow Us", color: "hover:border-[#e1306c] hover:shadow-[0_14px_40px_rgba(225,48,108,0.2)]", btnBg: "bg-[linear-gradient(135deg,#e1306c,#833ab4)]" },
          { icon: "💬", name: "WhatsApp", handle: "Study Group", btn: "Join Group", color: "hover:border-[#25d366] hover:shadow-[0_14px_40px_rgba(37,211,102,0.2)]", btnBg: "bg-[#25d366]" },
        ].map((s) => (
          <a key={s.name} href="#" className={`flex-1 min-w-[200px] max-w-[240px] bg-card rounded-[20px] p-9 text-center no-underline transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-[1.5px] border-transparent hover:-translate-y-1.5 ${s.color}`}>
            <div className="text-[44px] mb-3.5">{s.icon}</div>
            <div className="text-[18px] font-bold text-foreground mb-1.5">{s.name}</div>
            <div className="text-[13px] text-muted-foreground mb-[18px]">{s.handle}</div>
            <span className={`inline-block px-6 py-[9px] rounded-[30px] text-[13px] font-semibold text-primary-foreground ${s.btnBg}`}>{s.btn}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Social;
