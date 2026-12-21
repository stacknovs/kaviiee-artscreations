import { ARTIST_NAME, MENU } from "../data/content.js";

export default function Footer({ onChange }) {
  return (
    <footer className="footer">
      <p className="footer-name">{ARTIST_NAME}</p>
      <span className="footer-rule" aria-hidden="true" />
      <nav className="footer-nav" aria-label="Footer">
        {MENU.map((item) => (
          <button key={item.id} onClick={() => onChange(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
      <p className="footer-copy">
        © {new Date().getFullYear()} {ARTIST_NAME}
      </p>
    </footer>
  );
}