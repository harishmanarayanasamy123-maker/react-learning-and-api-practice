
import { useState } from "react";

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    setMessage(`Welcome, ${formData.name}! Registration successful.`);

    setFormData({
      name: "",
      email: "",
      password: ""
    });
  };

  return (
    <section className="section-card">
      <h2>📝 Student Registration</h2>
      <p className="description">
        Enter your details to register.
      </p>

      <form onSubmit={handleSubmit} className="registration-form">
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit" className="primary-btn">
          Register
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
    </section>
  );
}

export default RegisterForm;

