import SmartImage from "@/components/SmartImage";

type NoteItem = {
  tag: string;
  name: string;
  desc: string;
  price: string;
  image: string;
  buttons: { btn: string; link: string }[];
};

const WA_91960_19535 = "https://wa.me/919196019535";
const WA_91960_14107 = "https://wa.me/919196014107";

const noteItems: NoteItem[] = [
  {
    tag: "ICSE Class 10th",
    name: "Detailed Short Notes — Science Bundle",
    desc: "Complete ICSE Class 10 Science detailed short notes — crisp, exam-ready and easy to revise.",
    price: "₹249",
    image: "https://i.postimg.cc/3xZPfCJg/a32bcffa-fa3f-47ff-a6e3-0caeb0e9ebab-(1).png",
    buttons: [
      { btn: "Buy Now · 91960 14107", link: WA_91960_14107 },
      { btn: "Buy Now · 91960 19535", link: WA_91960_19535 },
    ],
  },
  {
    tag: "ICSE Class 10th",
    name: "Detailed Short Notes — Social Bundle",
    desc: "ICSE Class 10 Social Studies detailed short notes — History & Civics and Geography made simple.",
    price: "₹149",
    image: "https://i.postimg.cc/jjdBpwLG/SOCIAL-COVER.png",
    buttons: [{ btn: "Buy Now · 91960 19535", link: WA_91960_19535 }],
  },
  {
    tag: "ICSE Class 10th",
    name: "Sure Shot Sample Papers 2027",
    desc: "Physics, Chemistry, Maths, Biology, English Lit, English Lang, Computer Application, History & Civics, Geography.",
    price: "₹249",
    image: "https://i.postimg.cc/4yXQ2Mfj/7c2663a6-98a6-40ee-9efb-2869210c263c.png",
    buttons: [
      { btn: "Buy Now · 91960 19535", link: WA_91960_19535 },
      { btn: "Buy Now · 91960 14107", link: WA_91960_14107 },
    ],
  },
];

const ShortNotes = () => (
  <section id="short-notes" className="py-[90px] px-6 bg-background border-t border-foreground/[0.06]">
    <div className="max-w-[1140px] mx-auto">
      <div className="text-center mb-[52px]">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">📚 Premium Materials</span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
          DETAILED <span className="text-primary">SHORT NOTES</span>
        </h2>
        <p className="text-muted-foreground text-[15px] max-w-[520px] mx-auto leading-relaxed">Crisp, exam-ready notes and sample papers. Order directly on WhatsApp.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {noteItems.map((n) => (
          <div key={n.name} className="bg-card rounded-[18px] overflow-hidden border-[1.5px] border-foreground/[0.06] transition-all duration-300 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(255,157,0,0.15)] hover:border-primary/40">
            <div className="aspect-video overflow-hidden bg-muted">
              <SmartImage src={n.image} alt={n.name} className="w-full h-full object-contain" />
            </div>
            <div className="p-[18px]">
              <span className="inline-block bg-primary/10 text-primary text-[11px] font-bold px-2.5 py-[3px] rounded-[20px] tracking-wide uppercase mb-2">{n.tag}</span>
              <div className="text-[16px] font-bold text-foreground mb-1.5 leading-snug">{n.name}</div>
              <p className="text-[13px] text-muted-foreground mb-4 leading-relaxed">{n.desc}</p>
              <div className="flex items-end justify-between border-t border-foreground/[0.06] pt-4 gap-3">
                <span className="font-display text-[24px] text-primary">{n.price}</span>
                <div className="flex flex-col gap-1.5 items-end">
                  {n.buttons.map((b) => (
                    <a
                      key={b.link}
                      href={b.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-primary-foreground no-underline px-[16px] py-[8px] rounded-[30px] text-[12px] font-semibold transition-all duration-300 hover:bg-primary-dark whitespace-nowrap"
                    >
                      {b.btn}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ShortNotes;
