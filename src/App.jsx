import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Experience from "./components/Experience";
import Destinations from "./components/Destinations";
import PromoSplit from "./components/PromoSplit";
import Stats from "./components/Stats";
import Gallery from "./components/Gallery";
import AboutAgency from "./components/AboutAgency";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="overflow-x-hidden">
        <Hero />
        <Features />
        <Experience />
        <Destinations />
        <PromoSplit />
        <Stats />
        <Gallery />
        <AboutAgency />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
