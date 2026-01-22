import './footer.css'

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>123 Sandwich Street</p>
          <p>Foodville, FD 12345</p>
          <p>Phone: (555) 123-4567</p>
          <p>Email: info@dagwoods.com</p>
        </div>
        <div className="footer-section">
          <h3>Hours</h3>
          <p>Monday - Friday: 10am - 9pm</p>
          <p>Saturday: 11am - 10pm</p>
          <p>Sunday: 11am - 8pm</p>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#"><i class="fab fa-facebook"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Dagwood's. All rights reserved.</p>
      </div>
    </footer>
    </>
  )
}
