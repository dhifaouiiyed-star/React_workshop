import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import {
  BagIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from './Icons'

const socials = [
  { label: 'Facebook', Icon: FacebookIcon },
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'X', Icon: TwitterIcon },
  { label: 'YouTube', Icon: YoutubeIcon },
]

function Footer() {
  return (
    <footer id="contact" className="ms-footer">
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <h2 className="ms-footer-brand">
              <BagIcon size={18} className="me-2" />
              MY STORE
            </h2>
            <p className="ms-footer-tagline">Fashion • Style • You</p>
          </Col>

          <Col xs={6} md={4}>
            <h3 className="ms-footer-title">About us</h3>
            <ul className="ms-footer-list">
              <li>
                <a href="#about">Our story</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </Col>

          <Col xs={6} md={4}>
            <h3 className="ms-footer-title">Follow us</h3>
            <div className="ms-socials">
              {socials.map(({ label, Icon }) => (
                <a key={label} href="#follow" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <hr className="ms-footer-rule" />
        <p className="ms-copyright">
          © {new Date().getFullYear()} My Store. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}

export default Footer
