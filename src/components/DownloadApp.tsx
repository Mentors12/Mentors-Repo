import { Button } from "@/components/ui/button";

const apps = [
  {
    name: "Vedant Mentors",
    icon: "https://i.postimg.cc/7LwTMNJm/unnamed.webp",
    phoneImage: "https://i.postimg.cc/4xJJW2wV/APP-VEDANT.png",
    platform: "android",
    link: "https://play.google.com/store/apps/details?id=co.rogers.nweld&hl=en_IN",
    badge: "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg",
  },
  {
    name: "My Institute App",
    icon: "https://i.postimg.cc/RV27ffRB/400x400bb-75.webp",
    phoneImage: "https://i.postimg.cc/4xJJW2wV/APP-VEDANT.png",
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
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl sm:text-5xl text-white mb-4 tracking-wide">
          DOWNLOAD THE APP
        </h2>
        <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto">
          Get access to courses, tests, and study material on the go. Available on both Android and iOS.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {apps.map((app) => (
          <div
            key={app.name}
            className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center">
              {/* Phone Image */}
              <div className="relative mb-6 w-full max-w-[220px]">
                <img
                  src={app.phoneImage}
                  alt={`${app.name} app preview`}
                  className="w-full h-auto rounded-xl shadow-2xl shadow-black/40"
                />
                {/* App icon badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-14 h-14 rounded-xl overflow-hidden border-2 border-white shadow-lg bg-white">
                  <img src={app.icon} alt={`${app.name} icon`} className="w-full h-full object-cover" />
                </div>
              </div>

              {/* App Name */}
              <h3 className="font-display text-2xl sm:text-3xl text-white mt-4 mb-1 tracking-wide">
                {app.name}
              </h3>

              {/* Org Code for iOS */}
              {app.orgCode && (
                <div className="mb-4 px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full">
                  <span className="text-primary text-sm font-medium">Org Code: {app.orgCode}</span>
                </div>
              )}

              {/* Download Button */}
              <a href={app.link} target="_blank" rel="noopener noreferrer" className="mt-2">
                <Button
                  variant="outline"
                  className="h-12 px-6 bg-transparent border-white/20 hover:bg-white hover:text-dark transition-all duration-300"
                >
                  <img
                    src={app.badge}
                    alt={app.platform === "ios" ? "Download on the App Store" : "Get it on Google Play"}
                    className="h-8 w-auto"
                  />
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DownloadApp;
