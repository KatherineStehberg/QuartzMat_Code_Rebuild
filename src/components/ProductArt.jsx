export default function ProductArt({ variant = 'bed' }) {
  const labels = {
    bed: 'QuartzMat',
    cover: 'Fundas',
    kids: 'Kids',
    blanket: 'Manta'
  };

  // Las fotos del repositorio (quartzmat-portatil.webp y quartzmat-funda.webp) están
  // dañadas. Al reemplazarlas, agregar aquí: bed: { src: `${base}images/...`, alt: '...' }
  const realImages = {};

  if (realImages[variant]) {
    return (
      <div className={`product-art product-art--${variant}`}>
        <img
          src={realImages[variant].src}
          alt={realImages[variant].alt}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  return (
    <div className={`product-art product-art--${variant}`} aria-label={`Ilustración conceptual ${labels[variant]}`}>
      <span className="quartz-orb" />
      <span className="quartz-orb quartz-orb--two" />
      <span className="quartz-orb quartz-orb--three" />
      <div className="product-art__label">{labels[variant]}</div>
    </div>
  );
}
