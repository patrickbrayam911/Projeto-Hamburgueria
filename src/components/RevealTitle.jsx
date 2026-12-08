import SplitText from '../SplitText';

// Título de seção que se revela letra por letra ao entrar na tela (SplitText do React Bits).
// Cada linha é animada separadamente para manter a linha de destaque em laranja.
// Com movimento reduzido, o SplitText mostra o texto direto.
export default function RevealTitle({ lines, id, className = '', as: Tag = 'h2' }) {
  const label = lines.map(l => l.text).join(' ');
  return (
    <Tag id={id} className={`reveal-title ${className}`} aria-label={label}>
      {lines.map((line, i) => (
        <span key={line.text} aria-hidden="true" className={line.accent ? 'accent' : undefined}>
          <SplitText
            tag="span"
            text={line.text}
            splitType="chars"
            effect="rise"
            delay={22}
            duration={0.9}
            threshold={0.2}
            rootMargin="-60px"
            textAlign="inherit"
            className={`reveal-line reveal-line-${i}`}
          />
        </span>
      ))}
    </Tag>
  );
}
