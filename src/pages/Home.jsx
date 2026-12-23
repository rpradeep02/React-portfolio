import { About, Contact, Experience, Hero, Tech, Works } from "../components";
import Backdrop from "../components/Backdrop";
import Results from "../components/Results";
import AskSection from "../components/ask/AskSection";
import { useCompactLayout, useLiteMode, usePrefersReducedMotion } from "../hooks/useMediaQuery";

const Home = () => {
  const lite = useLiteMode();
  const compact = useCompactLayout();
  const reducedMotion = usePrefersReducedMotion();

  return (
    // Clipped: tilted cards reach a little past the edge of a phone.
    <main className='overflow-x-clip'>
      <Backdrop />
      <Hero />
      {(lite || compact || reducedMotion) && <Results />}
      {/* Early on purpose: it is what recruiters look for first. */}
      <Tech />
      <About />
      <AskSection />
      <Experience />
      <Works />
      <div className='relative z-0 pb-[env(safe-area-inset-bottom)]'>
        <Contact />
      </div>
    </main>
  );
};

export default Home;
