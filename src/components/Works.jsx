import { motion } from "framer-motion";
import PropTypes from "prop-types";

import { styles } from "../styles";
import { github } from "../assets";
import { projects } from "../constants";
import { caseStudies } from "../content/library";
import CaseStudyCard from "./CaseStudyCard";
import LiveCard from "./LiveCard";
import Section from "./Section";
import { textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <LiveCard index={index} className='panel p-4'>
        <div className='relative w-full h-[200px] overflow-hidden rounded-xl'>
          <motion.img
            initial={{ scale: 1.35 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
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
    </LiveCard>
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
