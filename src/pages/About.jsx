import { ABOUT, ARTIST_NAME } from "../data/content.js";
import AnimatedBackground from "../components/AnimatedBackground.jsx";

export default function About({ onView }) {
  return (
    <section className="about-stage">
      <AnimatedBackground />

      <div className="about-copy">
  <h1 className="about-name">{ARTIST_NAME}</h1>
  <p className="about-tags">Aari Embroidery · Portraits · Mandalas · Mehendi</p>
  <p className="about-text">{ABOUT.text}</p>
  <button type="button" className="about-btn" onClick={onView}>
    VIEW MY WORK
  </button>
</div>

      <figure className="about-photo">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.webp`}
          alt={`Portrait of ${ARTIST_NAME}`}
          decoding="async"
        />
      </figure>
    </section>
  );
}