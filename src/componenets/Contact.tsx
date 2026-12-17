const Contact = () => (
  <section id="contact" className="py-[90px] px-6 bg-dark">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">📞 Get In Touch</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3 text-primary-foreground">
          HELP & <span className="text-primary">CONTACT US</span>
        </h2>
        <p className="text-white/45 text-[15px] max-w-[520px] mx-auto leading-relaxed">Have questions? We're always here. Reach out and our team will respond within 24 hours.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div>
          <h3 className="text-[22px] font-bold text-primary-foreground mb-3">We're here to guide you 🎯</h3>
          <p className="text-white/45 text-[15px] leading-relaxed mb-8">Whether you need help choosing a batch, have technical issues, or want to partner with us — our team is ready.</p>
          <div className="flex flex-col gap-4">
            {[
              { icon: "📧", label: "Email Us", value: "vedantmentors@gmail.com", href: "mailto:vedantmentors@gmail.com" },
              { icon: "💬", label: "Enrollment & Support", value: "+91 91960 14107 / +91 91960 19535" },
              { icon: "✈️", label: "Telegram", value: "@VedantMentors" },
              { icon: "📍", label: "Location", value: "Kanpur, Uttar Pradesh" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4 bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 transition-all duration-200 hover:border-primary hover:bg-primary/[0.08] cursor-pointer">
                <span className="text-[22px]">{c.icon}</span>
                <div>
                  <div className="text-[12px] text-white/35 uppercase tracking-wider">{c.label}</div>
                  {c.href ? (
                    <a href={c.href} className="text-[15px] font-semibold text-primary-foreground mt-0.5 no-underline hover:text-primary">{c.value}</a>
                  ) : (
                    <div className="text-[15px] font-semibold text-primary-foreground mt-0.5">{c.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <form className="space-y-[18px]" onSubmit={(e) => e.preventDefault()}>
          {[
            { label: "Your Name", type: "text", placeholder: "" },
            { label: "Email / Phone", type: "text", placeholder: "" },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-[13px] font-semibold text-white/55 mb-2 uppercase tracking-wide">{f.label}</label>
              <input type={f.type} className="w-full bg-white/[0.05] border border-white/[0.12] rounded-[10px] px-4 py-[13px] text-primary-foreground font-sans text-[14px] outline-none transition-all duration-200 focus:border-primary focus:bg-primary/[0.06]" />
            </div>
          ))}
          <div>
            <label className="block text-[13px] font-semibold text-white/55 mb-2 uppercase tracking-wide">Interested In</label>
            <select className="w-full bg-white/[0.05] border border-white/[0.12] rounded-[10px] px-4 py-[13px] text-primary-foreground font-sans text-[14px] outline-none transition-all duration-200 focus:border-primary focus:bg-primary/[0.06]">
              <option value="" className="bg-dark2">Select a course / topic</option>
              {["YODDHA 2027 — Supreme Batch", "YODDHA 2027 — Pro Batch", "YODDHA 2026 — Board Mastery", "Math Conqueror Batch", "Physics + Chemistry Mega Batch", "Vedant Elite — 1-on-1", "Free Resources", "Other Query"].map((o) => (
                <option key={o} value={o} className="bg-dark2">{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-white/55 mb-2 uppercase tracking-wide">Message</label>
            <textarea className="w-full bg-white/[0.05] border border-white/[0.12] rounded-[10px] px-4 py-[13px] text-primary-foreground font-sans text-[14px] outline-none transition-all duration-200 focus:border-primary focus:bg-primary/[0.06] min-h-[110px] resize-y" />
          </div>
          <a href="mailto:vedantmentors@gmail.com" className="block w-full bg-primary text-primary-foreground no-underline text-center py-3.5 rounded-xl text-[15px] font-bold font-sans transition-all duration-300 tracking-wide hover:bg-primary-dark hover:-translate-y-0.5">
            📧 Send Mail
          </a>
        </form>
      </div>
    </div>
  </section>
);

export default Contact;
