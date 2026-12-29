
import { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Code,
  ExternalLink,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        }
      );

      setStatus('success');

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Email error:', error);
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">


        <div className="contact-layout">

          {/* Left Side - Contact Information */}
          <div className="contact-info">

            <span className="contact-card-label">
              CONTACT INFORMATION
            </span>

            <h3>
              Let's Connect Together
            </h3>

            <p className="contact-info-description">
              I'm currently open to internship opportunities,
              collaborations, and interesting projects.
              Feel free to contact me.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email Me</span>
                <a href="mailto:aphyohein2005@gmail.com">
                  aphyohein2005@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <p>Monywa, Myanmar</p>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/AungPhyo774"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Code size={20} />
              </a>

              <a
                href="https://linkedin.com/in/aung-phyo-hein-9886123a6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <ExternalLink size={20} />
              </a>
            </div>

          </div>

          {/* Right Side - Only One Form Box */}
          <div className="contact-form-card">

            <div className="form-heading">
              <span className="contact-card-label">
                SEND A MESSAGE
              </span>

              <h3>Send Me a Message</h3>

              <p>
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="name">
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Your Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? 'Sending Message...'
                  : 'Send Message'}

                <Send size={18} />
              </button>

              {status === 'success' && (
                <p className="form-message success">
                  <CheckCircle size={18} />
                  Message sent successfully!
                </p>
              )}

              {status === 'error' && (
                <p className="form-message error">
                  <AlertCircle size={18} />
                  Something went wrong. Please try again.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
