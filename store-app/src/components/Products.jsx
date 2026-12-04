import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import { products } from '../data/products'
import ProductCard from './ProductCard'

function Products({ onAddToCart }) {
  return (
    <section id="products" className="ms-products">
      <Container>
        <div className="ms-section-head">
          <h2>Featured Products</h2>
          <p>Our best sellers, picked for you.</p>
        </div>

        <Row xs={1} sm={2} lg={4} className="g-4">
          {products.map((product) => (
            <Col key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Products
