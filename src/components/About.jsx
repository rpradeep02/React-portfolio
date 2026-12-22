import { motion } from "framer-motion";

import { styles } from "../styles";
import LiveCard from "./LiveCard";
import ScrollWords from "./ScrollWords";
import Section from "./Section";
import { AuthScene, CrmScene, DataScene, EventScene } from "./OverviewScenes";
import { textVariant } from "../utils/motion";

// The old overview paragraph, shared out between the kinds of work it described.
const WORK = [
  { title: "CRM integrations", text: "At SalesLoft, I connect Salesforce, HubSpot and Dynamics.", Scene: CrmScene },
  { title: "Event-driven systems", text: "Kafka-driven data syncs in Elixir, with better observability.", Scene: EventScene },
  { title: "Rails APIs and data", text: "Faster databases, automated workflows and test coverage at PlanSource. Rails shops and blogs before that.", Scene: DataScene },
  { title: "Auth and SSO", text: "OAuth flows at SalesLoft. Single sign-on, access control and learning platforms at Cornerstone.", Scene: AuthScene },
];

const About = () => (
  <Section id='about'>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>

    <ScrollWords
      text='I focus on reliable systems, clean data and useful experiences for users.'
      className='mt-4 text-white text-[24px] sm:text-[34px] font-bold leading-[1.3] max-w-3xl'
    />

    <div className='mt-12 grid gap-6 md:grid-cols-2'>
      {WORK.map(({ title, text, Scene }, index) => (
        <LiveCard key={title} index={index} className='panel overflow-hidden'>
          <div className='px-5 pt-6 sm:px-8 sm:pt-8'>
            <Scene />
          </div>
          <div className='p-6 sm:p-8'>
            <h3 className='text-white text-[22px] sm:text-[26px] font-bold leading-tight'>{title}</h3>
            <p className='mt-2 text-white-100 text-[16px] leading-relaxed'>{text}</p>
          </div>
        </LiveCard>
      ))}
    </div>
  </Section>
);

export default About;
