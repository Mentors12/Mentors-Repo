import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import PaidCourses from "@/components/PaidCourses";
import FreeCourses from "@/components/FreeCourses";
import ShortNotes from "@/components/ShortNotes";
import DownloadApp from "@/components/DownloadApp";
import YouTube from "@/components/YouTube";
import Social from "@/components/Social";
import About from "@/components/About";
import Faculty from "@/components/Faculty";
import Results from "@/components/Results";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navbar />
    <Hero />
    <MarqueeStrip />
    <PaidCourses />
    <FreeCourses />
    <ShortNotes />
    <Faculty />
    <Results />
    <DownloadApp />
    <YouTube />
    <Social />
    <About />
    <Reviews />
    <Contact />
    <Footer />
  </>
);

export default Index;
