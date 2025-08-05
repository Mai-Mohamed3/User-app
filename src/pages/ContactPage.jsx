import { useState } from 'react';
import '../assets/Style/ContactPage.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

const validateForm = () => {
  const nameRegex = /^[A-Za-z\s]{3,}$/;
  const emailRegex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;

  const isNameValid = nameRegex.test(formData.name);
  const isEmailValid = emailRegex.test(formData.email);
  const isMessageValid = formData.message.trim().length >= 10;

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    setError('Some data is invalid. Please check your input!!');
    return false;
  }

  return true;
};


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccess('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <section className="contact-page">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you!</p>

      {error && <div className="form-msg error">{error}</div>}
      {success && <div className="form-msg success">{success}</div>}

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email Address:
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message:
          <textarea
            name="message"
            rows="5"
            placeholder="Your message..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </label>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
