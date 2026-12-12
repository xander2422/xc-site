import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Journey from "../components/Journey";
import Services from "../components/Services";
import Videos from "../components/Videos";
import Consulting from "../components/Consulting";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Journey />
        <Services />
        <Videos />
        <Consulting />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
