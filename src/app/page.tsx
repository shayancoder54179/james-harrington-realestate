import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { FeaturedListings } from "@/components/FeaturedListings";
import { About } from "@/components/About";
import { PropertyTypes } from "@/components/PropertyTypes";
import { Testimonials } from "@/components/Testimonials";
import { Partners } from "@/components/Partners";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <FeaturedListings />
        <About />
        <PropertyTypes />
        <Testimonials />
        <Partners />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
