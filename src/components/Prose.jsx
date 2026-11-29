import Markdown from "react-markdown";
import PropTypes from "prop-types";

// Images inside posts load only when scrolled near.
// `node` is react-markdown's syntax tree entry, not an HTML attribute.
const LazyImage = ({ node: _node, alt, ...props }) => (
  <img {...props} alt={alt ?? ""} loading='lazy' />
);

LazyImage.propTypes = {
  node: PropTypes.object,
  alt: PropTypes.string,
};

const COMPONENTS = { img: LazyImage };

// Renders Markdown text. Raw HTML (including <!-- comments -->) is dropped.
// Styles live under `.prose` in index.css.
const Prose = ({ children }) => (
  <div className='prose'>
    <Markdown skipHtml components={COMPONENTS}>{children}</Markdown>
  </div>
);

Prose.propTypes = {
  children: PropTypes.string.isRequired,
};

export default Prose;
