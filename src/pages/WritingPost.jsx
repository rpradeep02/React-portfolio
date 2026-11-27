import { Link, useParams } from "react-router-dom";
import PropTypes from "prop-types";

import PageShell from "../components/PageShell";
import Prose from "../components/Prose";
import DraftBadge from "../components/DraftBadge";
import NotFound from "./NotFound";
import { posts, formatDate } from "../content/library";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Post = ({ post }) => {
  useDocumentTitle(post.title);

  return (
    <PageShell>
      <Link to='/writing' className='inline-flex items-center min-h-[44px] text-secondary hover:text-white'>
        &larr; All writing
      </Link>

      <article className='mt-4'>
        <h1 className='text-white font-black text-[32px] sm:text-[48px] leading-tight'>
          {post.title}
        </h1>
        {(post.date || post.draft) && (
          <p className='mt-3 flex items-center gap-3 text-secondary text-[14px]'>
            {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
            {post.draft && <DraftBadge />}
          </p>
        )}
        <div className='mt-8'>
          <Prose>{post.body}</Prose>
        </div>
      </article>
    </PageShell>
  );
};

Post.propTypes = {
  post: PropTypes.shape({
    title: PropTypes.string.isRequired,
    date: PropTypes.string,
    draft: PropTypes.bool,
    body: PropTypes.string.isRequired,
  }).isRequired,
};

const WritingPost = () => {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  return post ? <Post key={slug} post={post} /> : <NotFound />;
};

export default WritingPost;
