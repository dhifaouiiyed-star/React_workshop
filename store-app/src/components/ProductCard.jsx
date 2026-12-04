import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'

function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="ms-product-card h-100">
      <div className="ms-product-media">
        <Card.Img variant="top" src={product.image} alt={product.alt} loading="lazy" />
      </div>
      <Card.Body className="d-flex flex-column text-center">
        <span className="ms-product-category">{product.category}</span>
        <Card.Title as="h3" className="ms-product-title">
          {product.name}
        </Card.Title>
        <p className="ms-product-price">${product.price.toFixed(2)}</p>
        <Button
          variant="primary"
          className="ms-add-btn mt-auto"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
