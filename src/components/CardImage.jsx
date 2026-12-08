import { useState } from 'react';
import { CategoryIcon } from './Brand';

// Foto do produto; sem foto (ainda não gerada) ou com erro, mostra o ícone da categoria.
export default function CardImage({ src, alt, category, className = '' }) {
  const [failed, setFailed] = useState(false);
  const empty = !src || failed;
  return (
    <div className={`card-image ${className}`} data-empty={empty || undefined} data-category={category}>
      {empty
        ? <CategoryIcon category={category} />
        : <img src={src} alt={alt} width="1000" height="750" loading="lazy" decoding="async" onError={() => setFailed(true)} />}
    </div>
  );
}
