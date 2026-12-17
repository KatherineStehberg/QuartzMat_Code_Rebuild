const base = import.meta.env.BASE_URL;

export default function ProductArt({ variant = 'bed' }) {
  const labels = {
    bed: 'QuartzMat',
    cover: 'Fundas',
    kids: 'Kids',
    blanket: 'Manta'
  };

  // Faltan fotos reales de QuartzMat Niños y mantas de peso: agregarlas aquí (kids, blanket).
  const realImages = {
    bed: {
      src: `${base}images/quartzmat-portatil.webp`,
      alt: 'QuartzMat plegada en su bolso de tela con el logo de la marca'
    },
    cover: {
      src: `${base}images/quartzmat-funda.webp`,
      alt: 'Detalle de la etiqueta y la tela de una funda QuartzMat'
    }
  };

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
