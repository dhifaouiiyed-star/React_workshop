import Button from 'react-bootstrap/Button'
import Carousel from 'react-bootstrap/Carousel'
import Container from 'react-bootstrap/Container'
import { slides } from '../data/products'
import { ArrowRightIcon } from './Icons'

function HeroCarousel() {
  return (
    <Carousel id="home" fade interval={4500} className="ms-carousel">
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <div className="ms-slide">
            <img src={slide.image} alt={slide.alt} className="ms-slide-img" />
            <div className="ms-slide-overlay" />
            <Container className="ms-slide-content">
              <div className="ms-slide-text">
                <h1>{slide.title}</h1>
                <p>{slide.text}</p>
                <Button
                  variant="light"
                  size="lg"
                  href="#products"
                  className="ms-shop-btn"
                >
                  Shop Now <ArrowRightIcon size={16} className="ms-2" />
                </Button>
              </div>
            </Container>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default HeroCarousel
