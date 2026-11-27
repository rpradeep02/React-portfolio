import { Link } from "react-router-dom";

import PageShell from "../components/PageShell";
import DraftBadge from "../components/DraftBadge";
import { styles } from "../styles";
import { posts, formatDate } from "../content/library";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const WritingList = () => {
  useDocumentTitle("Writing");

  return (
    <PageShell>
      <p className={styles.sectionSubText}>Notes from my work</p>
      <h1 className={styles.sectionHeadText}>Writing.</h1>

      {posts.length === 0 ? (
        <p className='mt-8 text-secondary'>Nothing published yet.</p>
      ) : (
        <ul className='list-none mt-10 flex flex-col gap-4'>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/writing/${post.slug}`}
                className='block bg-tertiary rounded-2xl p-6 border border-transparent hover:border-[#915EFF]'
              >
                <h2 className='text-white font-bold text-[22px]'>{post.title}</h2>
                {(post.date || post.draft) && (
                  <p className='mt-2 flex items-center gap-3 text-secondary text-[13px]'>
                    {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
                    {post.draft && <DraftBadge />}
                  </p>
                )}
                {post.summary && (
                  <p className='mt-2 text-secondary text-[15px]'>{post.summary}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
};

export default WritingList;
