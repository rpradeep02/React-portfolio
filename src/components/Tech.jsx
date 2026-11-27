import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { skillGroups } from "../constants";
import { textVariant } from "../utils/motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>My Skills</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>Skills.</h2>
      </motion.div>

      <dl className='mt-12 max-w-3xl mx-auto flex flex-col gap-6'>
        {skillGroups.map((group) => (
          <div className='flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6' key={group.category}>
            <dt className='sm:w-48 shrink-0 text-secondary text-[14px] uppercase tracking-wider'>
              {group.category}
            </dt>
            <dd>
              <ul className='list-none flex flex-wrap gap-2'>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className='bg-tertiary text-white text-[14px] font-medium rounded-lg px-4 py-2'
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
