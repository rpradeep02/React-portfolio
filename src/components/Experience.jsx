import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PropTypes from "prop-types";

import { styles } from "../styles";
import { experiences, certifications } from "../constants";
import Section from "./Section";
import { useCompactLayout, usePrefersReducedMotion, useTallWindow } from "../hooks/useMediaQuery";
import { textVariant } from "../utils/motion";

const cardType = PropTypes.shape({
  company_name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  iconBg: PropTypes.string.isRequired,
  points: PropTypes.arrayOf(PropTypes.string).isRequired,
  summary: PropTypes.object.isRequired,
});

const Summary = ({ summary }) => (
  <>
    <p className='text-white font-black leading-[1.05] text-[40px] sm:text-[56px] lg:text-[68px]'>{summary.big}</p>
    <p className='mt-3 text-white-100 text-[18px] sm:text-[22px] leading-snug max-w-[30ch] sm:max-w-none'>{summary.text}</p>
    {summary.short.length > 0 && (
      <ul className='list-none mt-7 grid gap-x-8 gap-y-3 sm:grid-flow-col sm:auto-cols-fr'>
        {summary.short.map((line) => (
          <li key={line} className='border-t border-accent pt-3 text-white text-[16px] leading-snug'>{line}</li>
        ))}
      </ul>
    )}
  </>
);
Summary.propTypes = {
  summary: PropTypes.shape({
    big: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    short: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

const Details = ({ points }) => (
  <ul className={`list-disc ml-5 gap-x-10 ${points.length > 4 ? "xl:columns-2" : ""}`}>
    {points.map((point) => (
      <li key={point} className='text-white-100 text-[15px] leading-relaxed pl-1 mb-3 break-inside-avoid max-w-[62ch]'>{point}</li>
    ))}
  </ul>
);
Details.propTypes = { points: PropTypes.arrayOf(PropTypes.string).isRequired };

const Card = ({ job }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className='job-card bg-tertiary border border-secondary/25 rounded-3xl p-6 sm:p-9 lg:p-10 flex flex-col lg:flex-row lg:items-center gap-7 lg:gap-12'>
      <div className='lg:w-[250px] shrink-0'>
        <div className='w-16 h-16 rounded-2xl grid place-items-center' style={{ background: job.iconBg }}>
          <img src={job.icon} alt={`${job.company_name} logo`} width={128} height={128} loading='lazy' className='w-[62%] h-[62%] object-contain' />
        </div>
        <h3 className='mt-5 text-white text-[24px] font-bold leading-tight'>{job.company_name}</h3>
        <p className='mt-1 text-white-100 text-[16px]'>{job.title}</p>
        <p className='mt-1 text-secondary text-[15px]'>{job.date}</p>
      </div>
      <div className='flex-1 min-w-0'>
        {open ? <Details points={job.points} /> : <Summary summary={job.summary} />}
        <button
          type='button'
          aria-expanded={open}
          aria-label={`${open ? "Show less" : "Show details"}: ${job.title} at ${job.company_name}`}
          onClick={() => setOpen(!open)}
          className='focus-ring mt-5 min-h-[44px] text-[#cbb6ff] font-bold text-[15px] underline underline-offset-4'
        >
          {open ? "Show less" : "Show details"}
        </button>
      </div>
    </article>
  );
};
Card.propTypes = { job: cardType.isRequired };

// Each card pins near the top, then shrinks back as the next one slides over it.
const StackedCard = ({ job, index, total, progress }) => {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.035]);
  return (
    <div className='job-slot sticky' style={{ top: `${110 + index * 14}px` }}>
      <motion.div style={{ scale, transformOrigin: "center top" }}>
        <Card job={job} />
      </motion.div>
    </div>
  );
};
StackedCard.propTypes = {
  job: cardType.isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  progress: PropTypes.object.isRequired,
};

const JobStack = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 110px", "end end"] });
  return (
    <div ref={ref} className='job-stack mt-14'>
      {experiences.map((job, index) => (
        <StackedCard key={job.company_name + job.title} job={job} index={index} total={experiences.length} progress={scrollYProgress} />
      ))}
    </div>
  );
};

const JobList = () => (
  <div className='mt-10 flex flex-col gap-5'>
    {experiences.map((job) => (
      <motion.div key={job.company_name + job.title} initial={{ opacity: 0, y: 50, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <Card job={job} />
      </motion.div>
    ))}
  </div>
);

const Experience = () => {
  const compact = useCompactLayout();
  const reducedMotion = usePrefersReducedMotion();
  const tall = useTallWindow();

  return (
    <Section id='experience'>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Work Experience.</h2>
      </motion.div>

      {compact || reducedMotion || !tall ? <JobList /> : <JobStack />}

      <div className='mt-16 flex flex-col items-center text-center'>
        <h3 className='text-white text-[24px] font-bold'>Certifications</h3>
        <ul className='list-none mt-4 flex flex-wrap justify-center gap-4'>
          {certifications.map((certification) => (
            <li key={certification.name} className='panel px-6 py-4 flex flex-wrap items-center justify-center gap-x-4'>
              <span className='text-white text-[16px] font-medium'>{certification.name}</span>
              {certification.url && (
                <a href={certification.url} target='_blank' rel='noopener noreferrer' aria-label={`View the ${certification.name} badge on Credly (opens in a new tab)`} className='inline-flex items-center min-h-[44px] text-accent font-bold underline'>
                  View badge
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Experience;
