import { motion } from 'framer-motion';
import { styles } from '../styles';
import { heroComputer } from '../assets';
import { useLiteMode } from '../hooks/useMediaQuery';
import { ComputersCanvas } from './canvas';

const HeroIntro = () => {
  const lite = useLiteMode();

  return (
    <div className='flex flex-row gap-5'>
      <div className='flex flex-col justify-center items-center mt-5'>
        <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
        {/* Lite: the line follows the text height. Desktop: fixed length. */}
        <div className={`w-1 violet-gradient ${lite ? 'flex-1' : 'sm:h-80 h-40'}`} />
      </div>
      <div>
        <h1 className={`${styles.heroHeadText} hero-title text-white`}>
          Hi, I'm <span className='text-[#915EFF]'>Pradeep</span>
        </h1>
        <p className={`${styles.heroSubText} hero-subtitle mt-2 text-white-100`}>
          I develop Ruby on rails and React<br className='sm:block hidden' />&nbsp;
          based web applications
        </p>
      </div>
    </div>
  );
};

const ScrollHint = () => (
  <a href='#about' className='hero-scroll'>
    <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
      <motion.div
        animate={{
          y: [0, 24, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatType: "loop",
        }}
        className='w-3 h-3 rounded-full bg-secondary mb-1'
      />
    </div>
  </a>
);

const Hero = () => {
  const lite = useLiteMode();

  // Lite mode: text, then a static image, then the scroll hint, all in normal flow.
  if (lite) {
    return (
      <section className='relative w-full min-h-[100svh] mx-auto flex flex-col'>
        <div className={`hero-lite-body ${styles.paddingX} w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center gap-6`}>
          <HeroIntro />
          <img
            src={heroComputer}
            alt='Desktop computer with a code editor on screen'
            width={1200}
            height={457}
            className='hero-image block w-full max-w-2xl h-auto mx-auto'
          />
        </div>
        <div className='hero-scroll-row flex justify-center items-center pt-4 pb-6'>
          <ScrollHint />
        </div>
      </section>
    );
  }

  return (
    <section className='relative w-full min-h-[100svh] mx-auto'>
      <div className={`hero-desktop-intro absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX}`}>
        <HeroIntro />
      </div>

      <div className='absolute inset-0'>
        <ComputersCanvas />
      </div>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <ScrollHint />
      </div>
    </section>
  );
};

export default Hero;
