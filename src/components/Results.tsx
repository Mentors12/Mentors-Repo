import SmartImage from "@/components/SmartImage";

const RESULT_IMAGES = [
  "https://i.postimg.cc/153HLptt/1.png",
  "https://i.postimg.cc/m2gw0QDr/2.png",
  "https://i.postimg.cc/50J5pzTd/3.png",
  "https://i.postimg.cc/j5T6vfmr/4.png",
  "https://i.postimg.cc/Wb1nQM3D/5.png",
  "https://i.postimg.cc/HxtwNx1k/10.png",
  "https://i.postimg.cc/50mBr0WB/11.png",
  "https://i.postimg.cc/XJgfPJ6w/12.png",
  "https://i.postimg.cc/hvPLRBKb/13.png",
  "https://i.postimg.cc/mk2YWsTw/14.png",
  "https://i.postimg.cc/6q5rxXBP/15.png",
  "https://i.postimg.cc/cC4RGSsq/16.png",
  "https://i.postimg.cc/8PXHDjJ4/17.png",
  "https://i.postimg.cc/02XfxbMC/18.png",
  "https://i.postimg.cc/FsCZm7d2/19.png",
  "https://i.postimg.cc/fR3vbDmC/20.png",
  "https://i.postimg.cc/7hY3rkxw/21.png",
  "https://i.postimg.cc/7hsgxW68/22.png",
  "https://i.postimg.cc/zvtnJcBB/23.png",
  "https://i.postimg.cc/KjqnZHzj/24.png",
  "https://i.postimg.cc/3xyZwYmq/25.png",
  "https://i.postimg.cc/wjtkBgD8/26.png",
  "https://i.postimg.cc/MHPyWFTn/27.png",
  "https://i.postimg.cc/BZM5cXCM/28.png",
  "https://i.postimg.cc/jqZ6QLh9/29.png",
  "https://i.postimg.cc/44Bvbm1j/30.png",
  "https://i.postimg.cc/nhs1LpqM/31.png",
  "https://i.postimg.cc/0yL0MFCN/32.png",
  "https://i.postimg.cc/44Bvbm5R/33.png",
  "https://i.postimg.cc/v837Lczb/34.png",
  "https://i.postimg.cc/qBjcXzLM/35.png",
  "https://i.postimg.cc/MZd0bvDX/36.png",
  "https://i.postimg.cc/3xPF4VZg/37.png",
  "https://i.postimg.cc/rwvN039G/38.png",
  "https://i.postimg.cc/zG9Fb6kS/39.png",
  "https://i.postimg.cc/s279pmnW/40.png",
  "https://i.postimg.cc/X7qf24H4/41.png",
  "https://i.postimg.cc/9F0dxC84/42.png",
  "https://i.postimg.cc/qMqsm4bN/43.png",
  "https://i.postimg.cc/28yQHrcW/44.png",
  "https://i.postimg.cc/pXrf0RGQ/45.png",
  "https://i.postimg.cc/pXSD444f/46.png",
  "https://i.postimg.cc/8PYh999d/47.png",
  "https://i.postimg.cc/BQzxkkkz/48.png",
  "https://i.postimg.cc/vHKWkkk2/49.png",
  "https://i.postimg.cc/pLnDHktb/50.png",
  "https://i.postimg.cc/4xhzgwTZ/51.png",
];

const Row = ({ speed }: { speed: string }) => {
  const items = [...RESULT_IMAGES, ...RESULT_IMAGES];
  return (
    <div className="relative w-full overflow-x-auto no-scrollbar touch-pan-x">
      <div className={`flex gap-5 w-max ${speed} hover:[animation-play-state:paused] py-3`}>
        {items.map((src, i) => (
          <div
            key={i}
            className="shrink-0 w-[240px] aspect-square rounded-[18px] overflow-hidden border-2 border-primary/30 bg-card shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-primary transition-all"
          >
            <SmartImage src={src} alt={`Top result ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Results = () => (
  <section id="results" className="py-[90px] bg-background overflow-hidden">
    <div className="max-w-[1140px] mx-auto px-6 text-center mb-10">
      <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-[30px] text-[12px] font-bold tracking-[1.5px] uppercase mb-3.5">
        🏆 Our Toppers
      </span>
      <h2 className="font-display text-[clamp(36px,5vw,58px)] tracking-wide leading-[1.05] mb-3">
        OUR <span className="text-primary">RESULTS</span>
      </h2>
      <p className="text-muted-foreground text-[15px] max-w-[560px] mx-auto leading-relaxed">
        Real students. Real ranks. Real proof of consistent board-topping mentorship.
      </p>
    </div>
    <div className="space-y-5">
      <Row speed="animate-scroll-x-results" />
      <Row speed="animate-scroll-x-results-slow" />
    </div>
  </section>
);

export default Results;