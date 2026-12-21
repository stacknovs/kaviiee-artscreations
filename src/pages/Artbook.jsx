import { ARTS } from "../data/content.js";

export default function Artbook() {
  return (
    <section>
      <h1 className="title">Original Art</h1>
      <div className="gallery">
        {ARTS.map((art) => (
          <figure key={art.id}>
            <img
  src={art.src}
  srcSet={art.srcSet}
  sizes="(max-width: 800px) 50vw, 400px"
  width={art.width}
  height={art.height}
  alt={art.alt}
  loading="lazy"
  decoding="async"
/>
          </figure>
        ))}
      </div>
    </section>
  );
}