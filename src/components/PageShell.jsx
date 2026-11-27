import PropTypes from "prop-types";

import { styles } from "../styles";

// Shared frame for the text pages: clears the fixed nav, one readable column.
const PageShell = ({ children }) => (
  <main className={`${styles.paddingX} max-w-4xl mx-auto min-h-[100svh] pt-28 pb-20`}>
    {children}
  </main>
);

PageShell.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PageShell;
