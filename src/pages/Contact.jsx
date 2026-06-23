import { useState, useEffect } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [emailError, setEmailError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";
    if (!form.email) newErrors.email = "Email is required";
    else if (!form.email.includes("@"))
      newErrors.email = "Invalid email format";

    if (!form.message) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSuccess(false), 3000);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (form.email && !form.email.includes("@")) {
        setEmailError("Email format is incorrect");
      } else {
        setEmailError("");
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [form.email]);

  return (
    <div className="contact-page">

      <h1 className="contact-title">📩 Contact Me</h1>

      <div className="contact-container">

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <p className="error">{errors.name}</p>

          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>
          <p className="error">{emailError}</p>

          <textarea
            name="message"
            placeholder="Your Message..."
            value={form.message}
            onChange={handleChange}
          />
          <p className="error">{errors.message}</p>

          <button type="submit">🚀 Send Message</button>

          {success && (
            <div className="success">
              ✅ Message sent successfully!
            </div>
          )}

        </form>

        {/* LIVE PREVIEW */}
        <div className="contact-preview">

          <h3>Live Preview 👀</h3>

          <p><b>Name:</b> {form.name || "Not typed yet"}</p>
          <p><b>Email:</b> {form.email || "Not typed yet"}</p>
          <p><b>Message:</b> {form.message || "Not typed yet"}</p>

        </div>

      </div>
    </div>
  );
}

export default Contact;

