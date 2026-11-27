import {
  About, Contact, Experience, Hero, Tech, Works, StarsCanvas,
} from "../components";

const Home = () => (
  <main>
    <div className='bg-hero-pattern bg-cover bg-center bg-no-repeat'>
      <Hero />
    </div>
    <About />
    <Experience />
    <Tech />
    <Works />
    <div className='relative z-0 pb-[env(safe-area-inset-bottom)]'>
      <Contact />
      <StarsCanvas />
    </div>
  </main>
);

export default Home;
