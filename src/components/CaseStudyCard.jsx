import { Link } from "react-router-dom";
import PropTypes from "prop-types";

import DraftBadge from "./DraftBadge";

// A main project on the home page. The whole card is one link.
const CaseStudyCard = ({ slug, title, summary, draft }) => (
  <Link
    to={`/work/${slug}`}
    className='case-study-card block green-pink-gradient p-[1px] rounded-[20px] shadow-card'
  >
    <div className='bg-tertiary rounded-[20px] h-full min-h-[200px] p-6 flex flex-col gap-3'>
      {draft && (
        <p><DraftBadge /></p>
      )}
      <h3 className='text-white font-bold text-[24px]'>{title}</h3>
      <p className='text-secondary text-[15px]'>{summary}</p>
      <p className='mt-auto text-[#915EFF] font-bold'>Read the case study &rarr;</p>
    </div>
  </Link>
);

CaseStudyCard.propTypes = {
  slug: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  summary: PropTypes.string,
  draft: PropTypes.bool,
};

export default CaseStudyCard;
