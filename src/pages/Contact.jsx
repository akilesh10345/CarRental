import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";

const info = [
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "support@driveeasy.example" },
  { icon: MapPin, label: "Office", value: "Gandhipuram, Coimbatore, Tamil Nadu" },
  { icon: Clock, label: "Hours", value: "Every day, 8 AM to 9 PM" }
];

function Contact() {
  const { user } = useAuth();
  const { toast } = useUI();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", message: "" });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  function handleSubmit(e) {
    e.preventDefault();
    // Front-end only: messages are kept in localStorage. Swap this for an API or EmailJS later.
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem("driveeasy_messages")) || []; } catch { /* ignore */ }
    saved.push({ ...form, sentAt: new Date().toISOString() });
    localStorage.setItem("driveeasy_messages", JSON.stringify(saved));

    toast("Message sent. We'll reply within one working day.");
    setForm({ ...form, message: "" });
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Contact us</h1>
        <p>Questions about a booking or a car? Send us a message.</p>
      </header>

      <div className="contact-layout">
        <ul className="contact-info card">
          {info.map(({ icon: Icon, label, value }) => (
            <li key={label}><Icon size={20} /><div><span>{label}</span><strong>{value}</strong></div></li>
          ))}
        </ul>

        <form className="card" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input className="input" value={form.name} onChange={set("name")} placeholder="Your name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input className="input" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea className="input" rows={6} value={form.message} onChange={set("message")} placeholder="How can we help?" required />
          </label>
          <button type="submit" className="btn">Send message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
