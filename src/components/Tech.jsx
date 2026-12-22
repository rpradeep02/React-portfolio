import { motion } from "framer-motion";
import PropTypes from "prop-types";

import { styles } from "../styles";
import Section from "./Section";
import { aiSkills, certifications, skillGroups } from "../constants";
import { textVariant, zoomIn } from "../utils/motion";

// Card widths on wide screens, out of six columns: 2+2+2, 2+4, 3+3, 6.
const SPANS = [
  "lg:col-span-2", "lg:col-span-2", "lg:col-span-2",
  "lg:col-span-2", "lg:col-span-4",
  "lg:col-span-3", "lg:col-span-3",
  "md:col-span-2 lg:col-span-6",
];

const Chips = ({ items }) => (
  <ul className='list-none flex flex-wrap gap-2'>
    {items.map((item) => (
      <li key={item} className='bg-primary/45 text-white text-[15px] font-medium rounded-lg px-4 py-2'>{item}</li>
    ))}
  </ul>
);
Chips.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired };

const AiCard = () => {
  const [certificate] = certifications;
  return (
    <motion.div variants={zoomIn(0, 0.6)} className='ai-card mt-12 rounded-3xl p-6 sm:p-9 grid gap-9 lg:grid-cols-[1.4fr_1fr]'>
      <div>
        <h3 className='text-white font-black text-[30px] sm:text-[40px] leading-tight'>{aiSkills.title}</h3>
        <p className='mt-2 mb-6 text-white text-[17px] sm:text-[20px] leading-snug max-w-xl'>{aiSkills.text}</p>
        <Chips items={aiSkills.skills} />
        <h4 className='mt-6 mb-3 text-white font-bold text-[16px]'>AI tools I work with</h4>
        <Chips items={aiSkills.tools} />
      </div>
      <div className='bg-primary/45 rounded-2xl p-6 flex flex-col items-start'>
        <h4 className='text-white font-bold text-[20px] leading-snug'>{certificate.name}</h4>
        <ul className='list-disc ml-5 mt-4 mb-5 text-white text-[16px] leading-relaxed'>
          {aiSkills.certified.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
        <a href={certificate.url} target='_blank' rel='noopener noreferrer' aria-label={`View the ${certificate.name} certificate on Credly (opens in a new tab)`} className='focus-ring mt-auto inline-flex items-center min-h-[44px] px-5 rounded-xl bg-white text-primary font-bold text-[15px]'>
          View certificate
        </a>
      </div>
    </motion.div>
  );
};

const Tech = () => (
  <Section id='skills'>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>My Skills</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Skills.</h2>
    </motion.div>

    <AiCard />

    <dl className='mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-6'>
      {skillGroups.map((group, index) => (
        <motion.div
          variants={zoomIn((index % 3) * 0.08, 0.5)}
          className={`panel p-6 sm:p-7 ${SPANS[index]}`}
          key={group.category}
        >
          <dt className='text-white text-[19px] font-bold mb-4'>
            {group.category}
          </dt>
          <dd>
            <ul className='list-none flex flex-wrap gap-2'>
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className='bg-white/10 text-white text-[14px] font-medium rounded-lg px-4 py-2'
                >
                  {skill}
                </li>
              ))}
            </ul>
          </dd>
        </motion.div>
      ))}
    </dl>
  </Section>
);

export default Tech;
