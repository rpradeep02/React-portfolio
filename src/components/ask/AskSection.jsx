import { motion } from "framer-motion";

import Section from "../Section";
import { styles } from "../../styles";
import { textVariant, zoomIn } from "../../utils/motion";
import { useAsk } from "./context";
import { questions } from "./questions";

const AskSection = () => {
  const { openChat } = useAsk();
  return (
    <Section id='ask'>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Ask about me.</h2>
        <p className='mt-3 text-secondary text-[18px] max-w-2xl'>
          My AI assistant has read my resume. Pick a question, or ask your own.
        </p>
      </motion.div>
      <div className='mt-10 grid gap-4 md:grid-cols-2'>
        {questions.map((q, i) => (
          <motion.button
            key={q.id}
            type='button'
            variants={zoomIn(i * 0.08, 0.5)}
            onClick={() => openChat(q)}
            className='focus-ring panel text-left text-white font-bold text-[18px] sm:text-[20px] leading-snug p-6 sm:p-7 min-h-[110px] transition-colors hover:border-accent hover:bg-tertiary'
          >
            {q.text}
          </motion.button>
        ))}
      </div>
    </Section>
  );
};

export default AskSection;
