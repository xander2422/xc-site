import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Journey from "../components/Journey";
import Statement from "../components/Statement";
import Services from "../components/Services";
import Videos from "../components/Videos";
import Consulting from "../components/Consulting";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import content from "../content";
import { getLatestVideos } from "../lib/youtube";

export default async function Home() {
  // One fetch decides both the section and its nav link, so they never disagree.
  const videos = await getLatestVideos(content.youtube.channelId, 3);

  return (
    <>
      <Nav hasVideos={videos.length > 0} />
      <main>
        <Hero />
        <Marquee />
        <Journey />
        <Statement />
        <Services />
        <Videos videos={videos} />
        <Consulting />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
