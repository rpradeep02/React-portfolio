import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences, certifications } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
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
            alt={experience.title}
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
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-white-100 text-[14px] pl-1 tracking-wider'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>
        What I have done so far
      </p>
      <h2 className={`${styles.sectionHeadText} text-center`}>
        Work Experience.
      </h2>
    </motion.div>

    <div className='mt-20 flex flex-col'>
      <VerticalTimeline>
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={`experience-${index}`}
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
                className='inline-flex items-center min-h-[44px] text-[#915EFF] font-bold underline'
              >
                View badge
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  </>
  )
}

export default SectionWrapper(Experience, "experience")