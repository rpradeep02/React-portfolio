import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { useLiteMode } from "../hooks/useMediaQuery";
import { textVariant } from "../utils/motion";

const Tech = () => {
  const lite = useLiteMode();

  return (
    <>

      <motion.div  variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>My Skills</p> <br></br>
      </motion.div>

      {lite ? (
        // Plain icons: no 3D canvases on touch or narrow screens.
        <ul className='list-none grid grid-cols-3 sm:grid-cols-6 gap-x-4 gap-y-8'>
          {technologies.map((technology) => (
            <li className='flex flex-col items-center text-center' key={technology.name}>
              <div className='w-20 h-20 rounded-2xl bg-[#fff8eb] flex justify-center items-center'>
                <img
                  src={technology.icon}
                  alt=''
                  width={48}
                  height={48}
                  loading='lazy'
                  className='w-12 h-12 object-contain'
                />
              </div>
              <p className="mt-2 text-sm font-medium text-white">{technology.name}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className='flex flex-row flex-wrap justify-center gap-10'>
          {technologies.map((technology) => (
            <div className='w-28 h-28 text-center' key={technology.name}>
              <BallCanvas icon={technology.icon} />
                <p className="mt-2 text-sm font-medium">{technology.name}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Tech, "skills");
