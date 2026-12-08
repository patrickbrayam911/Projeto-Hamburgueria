// Marca da Brasa Burger: o burger em camadas separadas, como a vista explodida do vídeo.
// O mesmo desenho, simplificado, é o favicon (public/favicon.svg).
export function BrasaMark({ className = '' }) {
  return (
    <svg className={`brasa-mark ${className}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path className="layer layer-top" d="M7 19.5C7 11 14.6 5 24 5s17 6 17 14.5c0 .8-.7 1.5-1.5 1.5h-31C7.7 21 7 20.3 7 19.5Z" />
      <rect className="layer layer-cheese" x="6" y="24" width="36" height="3.5" rx="1.75" />
      <rect className="layer layer-patty" x="8" y="30.5" width="32" height="6" rx="3" />
      <path className="layer layer-base" d="M7 40h34v1.5c0 1.9-1.6 3.5-3.5 3.5h-27A3.5 3.5 0 0 1 7 41.5V40Z" />
    </svg>
  );
}

export function Logo({ href = '#inicio', label = 'Brasa Burger, início' }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      <BrasaMark />
      <span className="logo-text">
        <span className="logo-name">Brasa</span>
        <small>Burger Club</small>
      </span>
    </a>
  );
}

// Ícones de traço usados no lugar da foto enquanto ela não é gerada (ver prompt.md).
const paths = {
  combos: <>
    <path d="M5 27c0-5.5 4.5-9 10-9s10 3.5 10 9z" /><path d="M5 31.5h20" /><path d="M6 36h18v1a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" />
    <path d="M30 18h13l-2.2 22h-8.6z" /><path d="M37 18l2-8 3.5-1" />
  </>,
  acompanhamentos: <>
    <path d="M14 22l3 20h14l3-20z" /><path d="M17 22l-2-12M21 22l-1-14M25 22l1-13M29 22l2-11M33 22l1-8" />
  </>,
  bebidas: <>
    <path d="M15 16h18l-2.5 26h-13z" /><path d="M14 16h20" /><path d="M26 16l3-10 5-1" /><path d="M17 26h14" />
  </>,
  sobremesas: <>
    <path d="M12 30h24l-3 12H15z" /><path d="M14 30c0-6 4-10 10-10s10 4 10 10" /><circle cx="24" cy="14" r="3.5" />
  </>,
};

export function CategoryIcon({ category }) {
  if (category === 'burgers') return <BrasaMark className="placeholder-mark" />;
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[category] ?? paths.combos}
    </svg>
  );
}
