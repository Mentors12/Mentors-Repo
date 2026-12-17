const communities = [
  {
    title: "ISC Class 11th Science",
    comingSoon: false,
    links: [
      { icon: "💬", name: "WhatsApp", btn: "Join Channel", href: "https://whatsapp.com/channel/0029VbCluF9EawdjiYD53z14", btnBg: "bg-[#25d366]", hoverColor: "hover:border-[#25d366] hover:shadow-[0_14px_40px_rgba(37,211,102,0.2)]" },
      { icon: "✈️", name: "Telegram", btn: "Join Channel", href: "https://t.me/ISC11th", btnBg: "bg-[#29b6f6]", hoverColor: "hover:border-[#29b6f6] hover:shadow-[0_14px_40px_rgba(41,182,246,0.2)]" },
      { icon: "📸", name: "Instagram", btn: "Follow Us", href: "https://www.instagram.com/vedantmentors/", btnBg: "bg-[linear-gradient(135deg,#e1306c,#833ab4)]", hoverColor: "hover:border-[#e1306c] hover:shadow-[0_14px_40px_rgba(225,48,108,0.2)]" },
    ],
  },
  {
    title: "ISC Class 11th Commerce",
    comingSoon: true,
    links: [
      { icon: "💬", name: "WhatsApp", btn: "Coming Soon", href: "#", btnBg: "bg-muted-foreground", hoverColor: "" },
      { icon: "✈️", name: "Telegram", btn: "Coming Soon", href: "#", btnBg: "bg-muted-foreground", hoverColor: "" },
      { icon: "📸", name: "Instagram", btn: "Coming Soon", href: "#", btnBg: "bg-muted-foreground", hoverColor: "" },
    ],
  },
  {
    title: "ICSE Class 10th",
    comingSoon: false,
    links: [
      { icon: "💬", name: "WhatsApp", btn: "Join Channel", href: "https://whatsapp.com/channel/0029Vb5pxE9CnA7l3CFUN12M", btnBg: "bg-[#25d366]", hoverColor: "hover:border-[#25d366] hover:shadow-[0_14px_40px_rgba(37,211,102,0.2)]" },
      { icon: "✈️", name: "Telegram", btn: "Join Channel", href: "https://t.me/vedantmentorsicseclass10", btnBg: "bg-[#29b6f6]", hoverColor: "hover:border-[#29b6f6] hover:shadow-[0_14px_40px_rgba(41,182,246,0.2)]" },
      { icon: "📸", name: "Instagram", btn: "Follow Us", href: "https://www.instagram.com/vedantmentors/", btnBg: "bg-[linear-gradient(135deg,#e1306c,#833ab4)]", hoverColor: "hover:border-[#e1306c] hover:shadow-[0_14px_40px_rgba(225,48,108,0.2)]" },
    ],
  },
  {
    title: "ICSE Class 9th",
    comingSoon: false,
    links: [
      { icon: "💬", name: "WhatsApp", btn: "Join Channel", href: "https://whatsapp.com/channel/0029VbCEKhn6buMNuOvxuY3H", btnBg: "bg-[#25d366]", hoverColor: "hover:border-[#25d366] hover:shadow-[0_14px_40px_rgba(37,211,102,0.2)]" },
      { icon: "✈️", name: "Telegram", btn: "Join Channel", href: "https://t.me/VedantmentorsICSE9th", btnBg: "bg-[#29b6f6]", hoverColor: "hover:border-[#29b6f6] hover:shadow-[0_14px_40px_rgba(41,182,246,0.2)]" },
      { icon: "📸", name: "Instagram", btn: "Follow Us", href: "https://www.instagram.com/vedantmentors/", btnBg: "bg-[linear-gradient(135deg,#e1306c,#833ab4)]", hoverColor: "hover:border-[#e1306c] hover:shadow-[0_14px_40px_rgba(225,48,108,0.2)]" },
    ],
  },
];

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

      <div className="space-y-12">
        {communities.map((c) => (
          <div key={c.title}>
            <h3 className="text-center font-display text-[28px] tracking-wide mb-1 text-foreground">
              {c.title}
              {c.comingSoon && <span className="ml-2 text-[13px] font-body text-muted-foreground bg-muted px-3 py-1 rounded-full align-middle">(Coming Soon)</span>}
            </h3>
            <div className="flex gap-5 justify-center flex-wrap mt-6">
              {c.links.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.href !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`flex-1 min-w-[180px] max-w-[220px] bg-card rounded-[20px] p-7 text-center no-underline transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-[1.5px] border-transparent ${c.comingSoon ? "opacity-60 pointer-events-none" : `hover:-translate-y-1.5 ${s.hoverColor}`}`}
                >
                  <div className="text-[38px] mb-3">{s.icon}</div>
                  <div className="text-[16px] font-bold text-foreground mb-1">{s.name}</div>
                  <span className={`inline-block px-5 py-[8px] rounded-[30px] text-[12px] font-semibold text-primary-foreground mt-3 ${c.comingSoon ? "bg-muted-foreground" : s.btnBg}`}>{s.btn}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Social;
