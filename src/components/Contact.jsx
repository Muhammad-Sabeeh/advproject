import './contact.css'

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact-section">
      <div className="contact-form fade-in">
        <h2>Contact Us</h2>
        <form id="contact-form">
          <div className="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
    </>
  )
}
