import { Link } from "react-router-dom";

import PageShell from "../components/PageShell";
import { styles } from "../styles";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const NotFound = () => {
  useDocumentTitle("Page not found");

  return (
    <PageShell>
      <h1 className={styles.sectionHeadText}>Page not found.</h1>
      <p className='mt-4 text-secondary'>This page does not exist or is not published yet.</p>
      <Link to='/' className='mt-6 inline-flex items-center min-h-[44px] text-[#915EFF] font-bold underline'>
        Go to the home page
      </Link>
    </PageShell>
  );
};

export default NotFound;
