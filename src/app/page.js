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
  // Films already shown in the journey are left out, so nothing appears twice.
  const inJourney = content.chapters.flatMap((c) => c.videos ?? []).map((v) => v.id);
  const videos = await getLatestVideos(content.youtube.channelId, 3, inJourney);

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
