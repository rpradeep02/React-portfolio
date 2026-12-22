import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { profile } from '../constants';
import { useCompactLayout, useLiteMode } from '../hooks/useMediaQuery';
import { ComputersCanvas } from './canvas';
import HeroImage from './HeroImage';
import Journey from './Journey';
import ZoomOnScroll from './ZoomOnScroll';
import { useAsk } from './ask/context';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

const HERO_LINKS = [
  { label: 'Resume', href: profile.resumeUrl, primary: true },
  { label: 'GitHub', href: profile.githubUrl, external: true },
  { label: 'LinkedIn', href: profile.linkedinUrl, external: true },
  { label: 'Email', href: profile.email && `mailto:${profile.email}` },
];

const BUTTON = 'inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border font-bold text-[15px]';

const HeroLinks = () => {
  const { openChat } = useAsk();
  return (
  // pointer-events-auto: on desktop the rest of the intro lets the mouse
  // through to the 3D computer behind it.
  <ul className='hero-links list-none flex flex-wrap gap-3 mt-5 w-fit pointer-events-auto'>
    <li>
      <button type='button' onClick={() => openChat()} className={`focus-ring ${BUTTON} bg-white border-white text-primary`}>
        Ask my AI
      </button>
    </li>
    {HERO_LINKS.map(({ label, href, primary, external }) => {
      // A link without a URL yet: visible only while developing.
      if (!href) {
        return import.meta.env.DEV ? (
          <li key={label}>
            <span className={`${BUTTON} border-dashed border-secondary text-secondary`}>
              {label} (add URL)
            </span>
          </li>
        ) : null;
      }

      return (
        <li key={label}>
          <a
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className={`${BUTTON} text-white ${
              primary ? 'bg-accent-dark border-accent' : 'bg-tertiary border-secondary hover:border-white'
            }`}
          >
            {label}
          </a>
        </li>
      );
    })}
  </ul>
  );
};

const HeroIntro = () => (
  <div className='flex flex-row gap-5'>
    <div className='flex flex-col justify-center items-center mt-2'>
      <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
      {/* The line follows the height of the text. */}
      <div className='w-1 flex-1 violet-gradient' />
    </div>
    <div className='min-w-0'>
      <p className='hero-greeting text-white font-bold text-[18px] sm:text-[24px]'>
        Hi, I&apos;m <span className='text-[#915EFF]'>Pradeep</span>
      </p>
      <h1 className='hero-title text-white font-black text-[36px] sm:text-[44px] lg:text-[56px] leading-[1.15]'>
        Senior Backend Engineer
      </h1>
      <p className='hero-subtitle mt-2 max-w-2xl text-white-100 font-medium text-[16px] sm:text-[20px] leading-normal'>
        Ruby on Rails, Elixir, React and TypeScript. I build CRM integrations and event-driven sync at SalesLoft.
      </p>
      <HeroLinks />
      {profile.openTo && (
        <p className='hero-open-to mt-3 text-secondary text-[14px] sm:text-[16px]'>{profile.openTo}</p>
      )}
    </div>
  </div>
);

const ScrollHint = () => (
  <Link to='/#skills' className='hero-scroll focus-ring rounded-xl pointer-events-auto flex flex-col items-center gap-2 text-white font-bold text-[15px]'>
    See my skills
    <div className='w-[30px] h-[52px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
      <motion.div
        animate={{
          y: [0, 14, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatType: "loop",
        }}
        className='w-3 h-3 rounded-full bg-secondary mb-1'
      />
    </div>
  </Link>
);

const Hero = () => {
  const lite = useLiteMode();
  const compact = useCompactLayout();
  const reducedMotion = usePrefersReducedMotion();

  // Phones, tablets and lite mode: text, then the computer (a static image in
  // lite mode), then the scroll hint, all in normal flow.
  if (lite || compact) {
    return (
      <section className='relative w-full min-h-[100svh] mx-auto flex flex-col overflow-x-clip bg-hero-pattern bg-cover bg-center'>
        <div className={`hero-lite-body ${styles.paddingX} w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center gap-6`}>
          <HeroIntro />
          {lite ? (
            <ZoomOnScroll>
              <HeroImage className='hero-image block w-full max-w-2xl h-auto mx-auto' />
            </ZoomOnScroll>
          ) : (
            <div className='hero-model w-full max-w-2xl h-[280px] mx-auto'>
              <ComputersCanvas />
            </div>
          )}
        </div>
        <div className='hero-scroll-row flex justify-center items-center pt-4 pb-6'>
          <ScrollHint />
        </div>
      </section>
    );
  }

  const intro = (
    <div className={`hero-desktop-intro absolute inset-x-0 top-[100px] z-10 max-w-7xl mx-auto ${styles.paddingX} pointer-events-none`}>
      <HeroIntro />
    </div>
  );
  const hint = (
    <div className='absolute z-10 bottom-6 w-full flex justify-center items-center pointer-events-none'>
      <ScrollHint />
    </div>
  );
  if (!reducedMotion) return <Journey intro={intro} hint={hint} />;

  return (
    <section className='relative w-full min-h-[100svh] mx-auto bg-hero-pattern bg-cover bg-center'>
      {intro}
      <div className='hero-canvas absolute inset-0'>
        <ComputersCanvas />
      </div>

      {hint}
    </section>
  );
};

export default Hero;
