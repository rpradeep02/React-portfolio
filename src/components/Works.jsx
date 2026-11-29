import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import PropTypes from "prop-types";

import { styles } from "../styles";
import { github } from "../assets";
import { projects } from "../constants";
import { caseStudies } from "../content/library";
import CaseStudyCard from "./CaseStudyCard";
import Section from "./Section";
import { useIsTouch, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { fadeIn, textVariant } from "../utils/motion";

const TILT_OPTIONS = {
  max: 45,
  scale: 1,
  speed: 450,
};

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  // No tilt on touch (it fires while a finger is scrolling) or with reduced motion.
  const isTouch = useIsTouch();
  const reducedMotion = usePrefersReducedMotion();
  const tilt = !isTouch && !reducedMotion;
  const Wrapper = tilt ? Tilt : "div";

  return (
    <motion.div variants={fadeIn("right", "spring", index * 0.5, 0.75)}>
      <Wrapper
        {...(tilt && { options: TILT_OPTIONS })}
        className='bg-tertiary p-4 rounded-2xl w-full h-full'
      >
        <div className='relative w-full h-[160px]'>
          <img
            src={image}
            alt={`Screenshot of ${name}`}
            width={800}
            height={450}
            loading='lazy'
            className='w-full h-full object-cover rounded-xl'
          />

          <a
            href={source_code_link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${name} source code on GitHub (opens in a new tab)`}
            className='absolute top-2 right-2 black-gradient w-11 h-11 rounded-full flex justify-center items-center'
          >
            <img
              src={github}
              alt=''
              width={64}
              height={64}
              loading='lazy'
              className='w-1/2 h-1/2 object-contain'
            />
          </a>
        </div>

        <div className='mt-4'>
          <h3 className='text-white font-bold text-[18px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[13px]'>{description}</p>
        </div>

        <div className='mt-3 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[13px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Wrapper>
    </motion.div>
  );
};

ProjectCard.propTypes = {
  index: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
  image: PropTypes.string.isRequired,
  source_code_link: PropTypes.string.isRequired,
};

const Works = () => {
  // Without a published case study, "Earlier work" is the whole section.
  const hasCaseStudies = caseStudies.length > 0;
  const EarlierHeading = hasCaseStudies ? "h3" : "h2";

  return (
    <Section id='work'>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        {hasCaseStudies && (
          <h2 className={styles.sectionHeadText}>Case studies.</h2>
        )}
      </motion.div>

      {hasCaseStudies && (
        <div className='mt-10 mb-20 grid grid-cols-1 md:grid-cols-2 gap-6'>
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} {...study} />
          ))}
        </div>
      )}

      <motion.div variants={textVariant()}>
        <EarlierHeading className='text-white font-black text-[28px] sm:text-[36px]'>
          Earlier work.
        </EarlierHeading>
      </motion.div>

      <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {projects
          .filter((project) => !project.hidden)
          .map((project, index) => (
            <ProjectCard key={project.name} index={index} {...project} />
          ))}
      </div>
    </Section>
  );
};

export default Works;
