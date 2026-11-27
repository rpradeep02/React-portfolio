import Markdown from "react-markdown";
import PropTypes from "prop-types";

// Renders Markdown text. Raw HTML (including <!-- comments -->) is dropped.
// Styles live under `.prose` in index.css.
const Prose = ({ children }) => (
  <div className='prose'>
    <Markdown skipHtml>{children}</Markdown>
  </div>
);

Prose.propTypes = {
  children: PropTypes.string.isRequired,
};

export default Prose;
