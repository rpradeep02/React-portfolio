import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import PropTypes from "prop-types";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences, certifications } from "../constants";
import Section from "./Section";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: "#1d1836",
      color: "#fff",
    }}
    contentArrowStyle={{ borderRight: "7px solid  #232631" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className='flex justify-center items-center w-full h-full'>
        <img
          src={experience.icon}
          alt={`${experience.company_name} logo`}
          width={128}
          height={128}
          loading='lazy'
          className='w-[60%] h-[60%] object-contain'
        />
      </div>
    }
  >
    <div>
      <h3 className='text-white text-[24px] font-bold'>{experience.company_name}</h3>
      <p
        className='text-secondary text-[16px] font-semibold'
        style={{ margin: 0 }}
      >
        {experience.title}
      </p>
    </div>

    <ul className='mt-5 list-disc ml-5 space-y-2'>
      {experience.points.map((point) => (
        <li key={point} className='text-white-100 text-[14px] pl-1 tracking-wider'>
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

ExperienceCard.propTypes = {
  experience: PropTypes.shape({
    company_name: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    iconBg: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

const Experience = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <Section id='experience'>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      {/* Clipped: cards bounce in from past the right edge, which would let the
          page scroll sideways. */}
      <div className='mt-20 flex flex-col overflow-x-clip'>
        <VerticalTimeline animate={!reducedMotion}>
          {experiences.map((experience) => (
            <ExperienceCard
              key={`${experience.company_name}-${experience.title}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>

      <div className='mt-16 flex flex-col items-center text-center'>
        <h3 className='text-white text-[24px] font-bold'>Certifications</h3>
        <ul className='list-none mt-4 flex flex-wrap justify-center gap-4'>
          {certifications.map((certification) => (
            <li
              key={certification.name}
              className='bg-tertiary rounded-xl px-5 py-3 flex flex-wrap items-center justify-center gap-x-4'
            >
              <span className='text-white text-[15px] font-medium'>{certification.name}</span>
              {certification.url && (
                <a
                  href={certification.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`View the ${certification.name} badge on Credly (opens in a new tab)`}
                  className='inline-flex items-center min-h-[44px] text-accent font-bold underline'
                >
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
