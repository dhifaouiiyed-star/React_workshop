import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Form from 'react-bootstrap/Form'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { useState } from 'react'
import { BagIcon, CartIcon, SearchIcon } from './Icons'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Categories', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function NavBar({ cartCount = 0 }) {
  const [showSearch, setShowSearch] = useState(false)

  return (
    <Navbar
      expand="lg"
      sticky="top"
      data-bs-theme="dark"
      className="ms-navbar"
    >
      <Container>
        <Navbar.Brand href="#home" className="ms-brand">
          <BagIcon size={20} className="me-2" />
          MY STORE
        </Navbar.Brand>

        {/* Actions toujours visibles, même sur mobile */}
        <div className="d-flex align-items-center order-lg-last ms-nav-actions">
          <Button
            variant="link"
            className="ms-icon-btn"
            aria-label="Search"
            aria-expanded={showSearch}
            onClick={() => setShowSearch((open) => !open)}
          >
            <SearchIcon />
          </Button>

          <Button
            variant="link"
            className="ms-icon-btn position-relative"
            aria-label={`Cart, ${cartCount} item(s)`}
            href="#cart"
          >
            <CartIcon />
            {cartCount > 0 && (
              <Badge bg="danger" pill className="ms-cart-badge">
                {cartCount}
              </Badge>
            )}
          </Button>

          <Navbar.Toggle aria-controls="ms-nav" className="ms-2" />
        </div>

        <Navbar.Collapse id="ms-nav">
          <Nav className="mx-auto ms-nav-links">
            {links.map((link, index) => (
              <Nav.Link
                key={link.label}
                href={link.href}
                className={index === 0 ? 'active' : undefined}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>

        {showSearch && (
          <Form
            className="ms-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <Form.Control
              type="search"
              size="sm"
              placeholder="Search products..."
              aria-label="Search products"
              autoFocus
            />
          </Form>
        )}
      </Container>
    </Navbar>
  )
}

export default NavBar
