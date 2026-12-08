export default function Gallery({ photos }) {
  return (
    <ul className="gallery">
      {photos.map((photo, index) => (
        <li key={photo.src ?? `empty-${index}`}>
          <figure className="gallery__item">
            {photo.src ? (
              <img
                src={`${import.meta.env.BASE_URL}${photo.src}`}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="gallery__empty" aria-hidden="true" />
            )}
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  )
}
