import { motion } from "framer-motion";

import { styles } from "../styles";
import Section from "./Section";
import { skillGroups } from "../constants";
import { textVariant, zoomIn } from "../utils/motion";

// Card widths on wide screens, out of six columns: 2+2+2, 2+4, 3+3, 6.
const SPANS = [
  "lg:col-span-2", "lg:col-span-2", "lg:col-span-2",
  "lg:col-span-2", "lg:col-span-4",
  "lg:col-span-3", "lg:col-span-3",
  "md:col-span-2 lg:col-span-6",
];

const Tech = () => (
  <Section id='skills'>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>My Skills</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Skills.</h2>
    </motion.div>

    <dl className='mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6'>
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
