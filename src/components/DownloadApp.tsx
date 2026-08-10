import { Button } from "@/components/ui/button";
import SmartImage from "@/components/SmartImage";

const apps = [
  {
    name: "Vedant Mentors",
    icon: "https://i.postimg.cc/7LwTMNJm/unnamed.webp",
    platform: "android",
    link: "https://play.google.com/store/apps/details?id=co.rogers.nweld&hl=en_IN",
    badge: "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg",
  },
  {
    name: "My Institute App",
    icon: "https://i.postimg.cc/RV27ffRB/400x400bb-75.webp",
    platform: "ios",
    link: "https://apps.apple.com/in/app/myinstitute/id1472483563",
    orgCode: "NWELD",
    badge: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg",
  },
];

const DownloadApp = () => (
  <section id="download" className="py-20 bg-dark relative overflow-hidden">
    {/* Decorative background elements */}
    <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
      <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-[100px]" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-primary rounded-full blur-[100px]" />
    </div>

    <div className="container relative z-10">
      <div className="text-center mb-12">
        <h2 className="font-display text-4xl sm:text-5xl text-white mb-4 tracking-wide">
          DOWNLOAD <span className="text-primary">THE APP</span>
        </h2>
        <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto">
          Get access to courses, tests, and study material on the go. Available on both Android and iOS.
        </p>
      </div>

      {/* Single Phone Image Centered */}
      <div className="flex justify-center mb-14">
        <div className="relative max-w-[380px] sm:max-w-[420px] w-full">
          <SmartImage
            src="https://i.postimg.cc/4xJJW2wV/APP-VEDANT.png"
            alt="App preview on phone"
            className="w-full h-auto rounded-2xl shadow-2xl shadow-black/40"
            wrapperClassName="h-auto"
          />
        </div>
      </div>

      {/* App Cards */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {apps.map((app) => (
          <div
            key={app.name}
            className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              {/* App Icon */}
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg bg-white mb-4">
                <img src={app.icon} alt={`${app.name} icon`} className="w-full h-full object-cover" />
              </div>

              {/* App Name */}
              <h3 className="font-display text-2xl sm:text-3xl text-white mb-1 tracking-wide">
                {app.name}
              </h3>

              {/* Org Code for iOS */}
              {app.orgCode && (
                <div className="mb-4 px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full">
                  <span className="text-primary text-sm font-medium">Org Code: {app.orgCode}</span>
                </div>
              )}

              {/* Download Button with glowing outline */}
              <a href={app.link} target="_blank" rel="noopener noreferrer" className="mt-4">
                <button className="relative inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-transparent border-2 border-primary text-white font-medium tracking-wide hover:bg-primary/10 transition-all duration-300 group shadow-[0_0_15px_rgba(251,176,59,0.25)] hover:shadow-[0_0_30px_rgba(251,176,59,0.5)]">
                  <img
                    src={app.icon}
                    alt={`${app.name} icon`}
                    className="w-7 h-7 rounded-md object-cover"
                  />
                  <span className="text-sm sm:text-base">
                    {app.platform === "ios" ? "Download on App Store" : "Get it on Google Play"}
                  </span>
                </button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DownloadApp;
