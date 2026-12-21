import { useState, useCallback, useEffect, useRef } from "react";import Modal from "../components/Modal.jsx";
import { CONTACT } from "../data/content.js";
import AnimatedBackground from "../components/AnimatedBackground.jsx";


const EMPTY = { name: "", email: "", message: "" };

const ICONS = {
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 6L2 7" />
    </>
  ),
};

function SocialIcon({ id }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[id]}
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const clearTimer = useRef(null);
const popupTimer = useRef(null);

useEffect(
  () => () => {
    clearTimeout(clearTimer.current);
    clearTimeout(popupTimer.current);
  },
  []
);

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
  e.preventDefault();
  const mail = CONTACT.socials.find((s) => s.id === "mail").href;
  const subject = encodeURIComponent(`Enquiry from ${form.name}`);
  const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
  window.location.href = `${mail}?subject=${subject}&body=${body}`;
  clearTimeout(clearTimer.current);
clearTimeout(popupTimer.current);

clearTimer.current = setTimeout(() => setForm(EMPTY), 5000);  // 5 sec: form clear
popupTimer.current = setTimeout(() => setSent(true), 5000);  // 10 sec: popup
};

const closeModal = useCallback(() => setSent(false), []);

  return (
    <section className="contact">
        <AnimatedBackground />
      <h1 className="contact-title">CONTACT ME</h1>
      <p className="contact-intro">{CONTACT.intro}</p>

      <form className="contact-form" onSubmit={submit}>
        <div className="c-field">
          <label htmlFor="name">NAME</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={update}
          />
        </div>

        <div className="c-field">
          <label htmlFor="email">EMAIL</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update}
          />
        </div>

        <div className="c-field c-field--full">
          <label htmlFor="message">MESSAGE</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={update}
          />
        </div>

        <div className="c-actions">
          <button className="c-submit" type="submit">
            SUBMIT
          </button>
        </div>
      </form>

      <ul className="socials" aria-label="Social links">
        {CONTACT.socials.map((s) => (
          <li key={s.id}>
            <a
  href={s.href}
  aria-label={s.label}
  {...(s.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
>
              <SocialIcon id={s.id} />
            </a>
          </li>
        ))}
      </ul>

      {sent && (
  <Modal
    title="DONE"
    // message="Your email app should open now. Press Send there to deliver the message."
    onClose={closeModal}
  />
)}
    </section>
  );
}