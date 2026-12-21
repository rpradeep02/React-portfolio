import { Link, useParams } from "react-router-dom";
import PropTypes from "prop-types";

import PageShell from "../components/PageShell";
import Prose from "../components/Prose";
import DraftBadge from "../components/DraftBadge";
import FlowDiagram from "../components/FlowDiagram";
import NotFound from "./NotFound";
import { styles } from "../styles";
import { caseStudies } from "../content/library";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Section = ({ title, children }) => (
  <section className='mt-12'>
    <h2 className='text-white font-bold text-[22px] sm:text-[26px] mb-4'>{title}</h2>
    {children}
  </section>
);

Section.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

// A flow drawn from `steps` and `branches`, or an image from `src`, or an empty
// slot until one of those is added.
const Diagram = ({ steps, branches, src, alt, caption, width, height }) => {
  let drawing = (
    <div className='diagram-slot flex items-center justify-center aspect-[16/9] w-full rounded-xl border-2 border-dashed border-secondary text-secondary text-center px-4'>
      [WRITE ME] Diagram goes here
    </div>
  );
  if (steps) {
    drawing = <FlowDiagram steps={steps} branches={branches} alt={alt} />;
  } else if (src) {
    drawing = (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading='lazy'
        className='w-full h-auto rounded-xl bg-white p-3'
      />
    );
  }

  return (
    <figure>
      {drawing}
      {caption && (
        <figcaption className='mt-3'>
          <Prose>{caption}</Prose>
        </figcaption>
      )}
    </figure>
  );
};

Diagram.propTypes = {
  steps: PropTypes.array,
  branches: PropTypes.array,
  src: PropTypes.string,
  alt: PropTypes.string,
  caption: PropTypes.string,
  width: PropTypes.number,
  height: PropTypes.number,
};

const CaseStudyBody = ({ study }) => {
  useDocumentTitle(study.title);

  return (
    <PageShell>
      <Link to='/#work' className='inline-flex items-center min-h-[44px] text-secondary hover:text-white'>
        &larr; Back to work
      </Link>

      <article className='mt-4'>
        <p className={`${styles.sectionSubText} flex items-center gap-3`}>
          Case study {study.draft && <DraftBadge />}
        </p>
        <h1 className='mt-2 text-white font-black text-[32px] sm:text-[48px] leading-tight'>
          {study.title}
        </h1>

        <Section title='1. The problem'>
          <Prose>{study.problem}</Prose>
        </Section>

        <Section title='2. How the data flows'>
          <Diagram {...study.diagram} />
        </Section>

        <Section title='3. Decisions and trade-offs'>
          <ol className='list-none flex flex-col gap-4'>
            {study.decisions.map((decision, index) => (
              <li key={index} className='bg-tertiary rounded-2xl p-5'>
                <h3 className='text-white font-bold text-[18px]'>{decision.title}</h3>
                <dl className='mt-3 grid gap-4 sm:grid-cols-2'>
                  <div>
                    <dt className='text-secondary text-[13px] uppercase tracking-wider mb-1'>The choice</dt>
                    <dd><Prose>{decision.choice}</Prose></dd>
                  </div>
                  <div>
                    <dt className='text-secondary text-[13px] uppercase tracking-wider mb-1'>The trade-off</dt>
                    <dd><Prose>{decision.tradeOff}</Prose></dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </Section>

        <Section title='4. What went wrong'>
          <Prose>{study.whatWentWrong}</Prose>
        </Section>

        <Section title='5. Results'>
          <Prose>{study.results}</Prose>
        </Section>
      </article>
    </PageShell>
  );
};

CaseStudyBody.propTypes = {
  study: PropTypes.shape({
    title: PropTypes.string.isRequired,
    draft: PropTypes.bool,
    problem: PropTypes.string.isRequired,
    diagram: PropTypes.shape({
      src: PropTypes.string,
      alt: PropTypes.string,
      caption: PropTypes.string,
    }).isRequired,
    decisions: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        choice: PropTypes.string.isRequired,
        tradeOff: PropTypes.string.isRequired,
      })
    ).isRequired,
    whatWentWrong: PropTypes.string.isRequired,
    results: PropTypes.string.isRequired,
  }).isRequired,
};

const CaseStudy = () => {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);

  return study ? <CaseStudyBody key={slug} study={study} /> : <NotFound />;
};

export default CaseStudy;
