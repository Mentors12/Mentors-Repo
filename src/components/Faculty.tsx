const faculty = [
  { name: "VISHAL SIR", subject: "Physics Faculty", img: "https://i.postimg.cc/Mp4WJbm3/VISHAL-SIR.png" },
  { name: "PRABHAT SIR", subject: "Chemistry Faculty", img: "https://i.postimg.cc/RZ8MxQLW/PRABHAT-SIR-PNG.png" },
  { name: "RIYA MA'AM", subject: "Biology Faculty", img: "https://i.postimg.cc/sg1VL075/RIYA-MAAM-PNG2.png" },
  { name: "FIZA MA'AM", subject: "Biology Faculty", img: "https://i.postimg.cc/gJ0Fwxsj/FIZA-MAAM-PNG.png" },
  { name: "PUNIT SIR", subject: "Mathematics Faculty", img: "https://i.postimg.cc/4xMJRbQ7/punit-sir.png" },
  { name: "RACHIT SIR", subject: "Mathematics Faculty", img: "https://i.postimg.cc/2S3ztXh4/Rachit-sir-png.png" },
];

import SmartImage from "@/components/SmartImage";

const FacultyCard = ({ f }: { f: typeof faculty[number] }) => (
  <div className="group glow-ring shrink-0 w-[260px] rounded-[22px] bg-card border border-foreground/10 p-6 flex flex-col items-center text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
    <div className="relative z-10 w-[160px] h-[160px] rounded-full border-[3px] border-primary p-2 overflow-hidden bg-gradient-to-b from-primary/10 to-transparent transition-transform duration-500 group-hover:scale-110">
      <div className="w-full h-full rounded-full overflow-hidden bg-muted flex items-end justify-center">
        <SmartImage
          src={f.img}
          alt={f.name}
          wrapperClassName="flex items-end justify-center overflow-visible"
          className="w-[140%] h-[140%] max-w-none object-contain object-bottom transition-transform duration-500 group-hover:scale-125"
        />
      </div>
    </div>
    <div className="relative z-10 mt-4 font-display tracking-wide text-[22px] text-foreground">{f.name}</div>
    <div className="relative z-10 text-[12px] uppercase tracking-[2px] text-primary font-semibold mt-1">{f.subject}</div>
  </div>
);

const Faculty = () => {
  const items = [...faculty, ...faculty];
  return (
    <section id="faculty" className="py-[90px] bg-background overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-6 text-center mb-12">
        <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">
          ⭐ Meet The Mentors
        </span>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
          OUR <span className="text-primary">FACULTY</span>
        </h2>
        <p className="text-muted-foreground text-[15px] max-w-[520px] mx-auto leading-relaxed">
          Hand-picked educators with years of board-result-driven experience.
        </p>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-8 w-max animate-scroll-x hover:[animation-play-state:paused] px-4 py-6">
          {items.map((f, i) => (
            <FacultyCard key={i} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;