// Texto de botão que "rola" letra por letra no hover (só com mouse): cada letra sobe
// e uma cópia idêntica entra por baixo, com um atraso curto entre elas.
// O leitor de tela recebe o texto inteiro uma vez só; as letras ficam escondidas dele.
export default function RollText({ children }) {
  const text = String(children);
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span className="roll-chars" aria-hidden="true">
        {Array.from(text, (ch, i) => {
          const c = ch === ' ' ? ' ' : ch;
          return <span className="roll-char" key={i} data-c={c} style={{ '--i': i }}>{c}</span>;
        })}
      </span>
    </span>
  );
}
