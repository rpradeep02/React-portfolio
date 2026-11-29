import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import Section from "./Section";
import { useIsTouch, usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { fadeIn, textVariant } from "../utils/motion";

const About = () => {
  // No tilt on touch (it fires while a finger is scrolling) or with reduced motion.
  const isTouch = useIsTouch();
  const reducedMotion = usePrefersReducedMotion();
  const Wrapper = isTouch || reducedMotion ? "div" : Tilt;

  return (
    <Section id='about'>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction </p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>
      {/* TODO(Pradeep): the old text said "6+ years of experience". Add a figure
          back only if it matches your resume. */}
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I am a backend engineer working on CRM integrations at SalesLoft, keeping data in sync with
        Salesforce, HubSpot and Dynamics. The work includes Kafka-driven activity syncing in Elixir,
        with support for custom objects, and OAuth flows protected by Redis mutex locking. I care about
        reliability, observability and clean data.
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <Wrapper key={service.title} className='xs:w-[250px] w-full'>
            <motion.div
              variants={fadeIn("right", "spring", index * 0.5, 0.75)}
              className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
            >
              <div className='bg-tertiary rounded-[20px] py-5 px-8 min-h-[280px] flex justify-evenly items-center flex-col'>
                <img
                  src={service.icon}
                  alt=''
                  width={64}
                  height={64}
                  loading='lazy'
                  className='w-16 h-16 object-contain'
                />

                <div className='text-center'>
                  <h3 className='text-white text-[20px] font-bold'>
                    {service.title}
                  </h3>
                  <p className='mt-2 text-secondary text-[14px]'>{service.detail}</p>
                </div>
              </div>
            </motion.div>
          </Wrapper>
        ))}
      </div>
    </Section>
  );
};

export default About;
