import { ARTIST_NAME, MENU } from "../data/content.js";

export default function Sidebar({ page, onChange }) {
  return (
    <aside className="sidebar">
      <img
        className="avatar"
        src={`${import.meta.env.BASE_URL}images/profile.jpeg`}
        alt={`${ARTIST_NAME} profile`}
      />
      <nav className="nav" aria-label="Main">
        {MENU.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            aria-current={page === item.id ? "page" : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}