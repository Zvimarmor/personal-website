import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { HeaderPlants } from '../components/Plants'
import Icon from '../components/Icon'
import './Blog.css'

const blogPosts = [
  {
    title: 'Song of Myself',
    date: 'Jul 2025',
    excerpt: 'The opening of Walt Whitman\'s poem.',
    lang: 'en',
    link: '/posts/song-of-myself',
  },
  {
    title: 'Thoughts on Time',
    date: 'Jul 2025',
    excerpt: 'Nearly 27: on age, Nagarjuna, and the names we give to time.',
    lang: 'he',
    link: '/posts/zman',
  },
  {
    title: 'Berkeley & Nagarjuna',
    date: 'Jun 2025',
    excerpt: 'On rationality, experience and truth.',
    lang: 'he',
    link: '/posts/berkeley-nagarjuna',
  },
  {
    title: 'Eviatar Shulman, Exercise 1',
    date: 'Apr 2025',
    excerpt: 'A drive to a desert festival, and the self watching from inside.',
    lang: 'he',
    link: '/posts/eviatar-shulman-task1',
  },
]

const Blog = () => (
  <Layout>
    <div className="container container--narrow">
      <header className="page-header">
        <HeaderPlants />
        <p className="eyebrow">Writing · {blogPosts.length} posts</p>
        <h1 className="page-title">Notes &amp; essays</h1>
        <p className="page-lede">Philosophy, poetry and the occasional thought on time, in English and Hebrew.</p>
      </header>

      <ul className="post-list">
        {blogPosts.map((post) => (
          <li key={post.link}>
            <Link to={post.link} className="post-row">
              <span className="post-date">{post.date}</span>
              <span className="post-main">
                <span className="post-title">
                  {post.title}
                  {post.lang === 'he' && <span className="post-lang">עברית</span>}
                </span>
                <span className="post-excerpt">{post.excerpt}</span>
              </span>
              <Icon name="arrowRight" size={18} className="post-arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </Layout>
)

export default Blog
