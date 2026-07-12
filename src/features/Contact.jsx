import { useState } from "react";
import { Clock } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      // Simulate form submission
      setSubmitted(true);
      setTimeout(() => {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section className="contact">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have a custom milling profile requirement? Or looking for a direct quote on bulk container shipments of teak or rosewood? Message us, and our timber grading experts will reach out to you within 24 hours.
          </p>

          <div className="info-box">
            <h4>📍 Main Warehouse Yards</h4>
            <p>Sector 62, Noida, Uttar Pradesh, 201301</p>
          </div>

          <div className="info-box">
            <h4>📧 Timber Inquiry Mail</h4>
            <p>sales@mywoods.com</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone Line</h4>
            <p>+91 98765 43210 (Mon-Sat, 9AM to 6PM)</p>
          </div>

          <div className="info-box">
            <h4><Clock size={16} style={{ display: "inline", marginRight: "6px" }} /> Operating Hours</h4>
            <p>Yards & Kilns: 08:00 AM - 05:00 PM</p>
            <p>Corporate Office: 09:30 AM - 06:30 PM</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Custom Request</h2>

          {submitted ? (
            <div style={{
              background: "rgba(20, 83, 45, 0.1)",
              color: "var(--wood-secondary)",
              padding: "16px",
              borderRadius: "8px",
              marginBottom: "20px",
              fontWeight: "600",
              fontSize: "0.95rem"
            }}>
              ✓ Thank you, {name}! Your timber inquiry has been registered. Our yards manager will contact you at {email} shortly.
            </div>
          ) : null}

          <label>Your Name *</label>
          <input 
            type="text" 
            placeholder="e.g. Rajesh Kumar" 
            required 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />

          <label>Email Address *</label>
          <input 
            type="email" 
            placeholder="e.g. rajesh@builders.com" 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />

          <label>Subject</label>
          <input 
            type="text" 
            placeholder="e.g. Burmese Teak Bulk Quote" 
            value={subject} 
            onChange={(e) => setSubject(e.target.value)} 
          />

          <label>Message details (Requirements, dimensions, CFT volume) *</label>
          <textarea
            rows="5"
            placeholder="Describe species, thickness, width, length, and quantity needed..."
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <button type="submit">Submit Timber Inquiry</button>
        </form>

      </div>
    </section>
  );
}