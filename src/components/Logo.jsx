const logoSrc = `${import.meta.env.BASE_URL}sportscom-logo.png`;

export default function Logo({
  className = "h-12 w-auto",
  alt = "IIM Indore Sports Committee logo",
}) {
  return (
    <img
      src={logoSrc}
      alt={alt}
      className={`select-none object-contain ${className}`.trim()}
      decoding="async"
    />
  );
}
