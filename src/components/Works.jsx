import React from "react";
import {Tilt} from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { useIsTouch } from "../hooks/useMediaQuery";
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
  // No tilt on touch: it fires while a finger is scrolling.
  const isTouch = useIsTouch();
  const Wrapper = isTouch ? "div" : Tilt;

  return (
    <motion.div variants={fadeIn("right", "spring", index * 0.5, 0.75)}>
      <Wrapper
        {...(!isTouch && { options: TILT_OPTIONS })}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full'
      >
        <div className='relative w-full h-[230px]'>
          <img
            src={image}
            alt='project_image'
            className='w-full h-full object-cover rounded-2xl'
          />

          <a
            href={source_code_link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${name} source code on GitHub (opens in a new tab)`}
            className='absolute top-3 right-3 black-gradient w-11 h-11 rounded-full flex justify-center items-center'
          >
            <img
              src={github}
              alt=''
              className='w-1/2 h-1/2 object-contain'
            />
          </a>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Wrapper>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Following projects showcases my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories. It reflects my ability to solve complex problems, work with different technologies,
          and manage projects effectively. <p className={`${styles.heroSubText} mt-2 text-white-100`}>
          Click on the Github icon for source code to the Projects</p>

        </motion.div>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "work")
