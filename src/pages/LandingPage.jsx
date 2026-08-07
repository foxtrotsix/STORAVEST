import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ScrollStory from "../components/ui/ScrollStory";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Problem from "../components/sections/Problem";
import Product from "../components/sections/Product";
import DashboardPreview from "../components/sections/DashboardPreview";
import Services from "../components/sections/Services";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";

export default function LandingPage() {
  return (
    <>
      <ScrollStory />
      <Header />
      <main>
        <Hero />
        <div className="horizontalStory" data-horizontal-story>
          <div className="horizontalSticky">
            <div className="horizontalTrack">
              <About />
              <Problem />
              <Product />
            </div>
          </div>
        </div>
        <DashboardPreview />
        <Services />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
