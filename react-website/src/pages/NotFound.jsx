import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { HeaderPlants } from '../components/Plants'
import Icon from '../components/Icon'

const NotFound = () => (
  <Layout noindex>
    <div className="container">
      <header className="page-header">
        <HeaderPlants />
        <p className="eyebrow">404</p>
        <h1 className="page-title">Lost in the graph.</h1>
        <p className="page-lede">This page doesn&rsquo;t exist, or it moved.</p>
        <div style={{ marginTop: 'var(--space-xl)' }}>
          <Link to="/" className="btn btn--primary">
            <Icon name="arrowLeft" size={16} /> Back home
          </Link>
        </div>
      </header>
    </div>
  </Layout>
)

export default NotFound
