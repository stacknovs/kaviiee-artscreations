import { ARTS } from "../data/content.js";

export default function Artbook() {
  return (
    <section>
      <h1 className="title">Original Art</h1>
      <div className="gallery">
        {ARTS.map((art) => (
          <figure key={art.id}>
            <img src={art.src} alt={art.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}