import { Link } from 'react-router-dom'
import Layout from './Layout'
import Icon from './Icon'
import './BlogPost.css'

const formatDate = (d) => {
  const date = new Date(d)
  return Number.isNaN(date.getTime())
    ? d
    : date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const BlogPost = ({ title, date, author, content, direction = 'ltr' }) => (
  <Layout>
    <div className="container container--narrow">
      <Link to="/blog" className="back-link">
        <Icon name="arrowLeft" size={16} /> All writing
      </Link>

      <article className={`article${direction === 'rtl' ? ' article--rtl' : ''}`} dir={direction} lang={direction === 'rtl' ? 'he' : 'en'}>
        <header className="article-header">
          <time className="eyebrow" dateTime={date} dir="ltr">
            {formatDate(date)}
          </time>
          <h1 className="article-title">{title}</h1>
          {author && <p className="article-author">{author}</p>}
        </header>
        <div className="article-body" dangerouslySetInnerHTML={{ __html: content }} />
      </article>
    </div>
  </Layout>
)

export default BlogPost
