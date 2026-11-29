import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplitText from './SplitText';
import videoSrc from '../videohamburguer.mp4';
import './style.css';

const menu = [
  { number: '01', name: 'O Clássico', description: 'Pão brioche, burger artesanal, queijo cheddar, alface e nosso molho da casa.', price: '32', tag: 'O FAVORITO' },
  { number: '02', name: 'Brasa Bacon', description: 'Burger suculento, cheddar derretido, bacon crocante e cebola caramelizada.', price: '38', tag: 'MAIS PEDIDO' },
  { number: '03', name: 'Verde da Casa', description: 'Burger vegetal, queijo, folhas frescas, tomate e maionese de ervas.', price: '35', tag: 'VEGETARIANO' },
];

function ScrollBurger() {
  const video = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced || fallback) return;
    const element = video.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!element || element.seeking || element.readyState < 1 || !Number.isFinite(element.duration) || !element.duration) return;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      // O arquivo original tem 24 quadros por segundo.
      const target = Math.round(progress * Math.max(0, element.duration * 24 - 1)) / 24;
      if (Math.abs(element.currentTime - target) < 1 / 48) return;
      try { element.currentTime = target; } catch { /* Aguarda o vídeo ficar disponível. */ }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    element?.addEventListener('loadedmetadata', schedule);
    element?.addEventListener('seeked', schedule);
    schedule();
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); element?.removeEventListener('loadedmetadata', schedule); element?.removeEventListener('seeked', schedule); cancelAnimationFrame(frame); };
  }, [reduced, fallback]);

  return <div className="page-background" aria-hidden="true">
    {!fallback && <video ref={video} src={videoSrc} muted playsInline preload="auto" onError={() => setFallback(true)} />}
  </div>;
}

function App() {
  return <>
    <ScrollBurger />
    <div className="demo-banner">PROJETO DEMONSTRATIVO · MARCA, CARDÁPIO E PREÇOS FICTÍCIOS</div>
    <header className="header"><a className="logo" href="#inicio" aria-label="Brasa Burger, início">brasa<span>.</span><small>BURGER CLUB</small></a><nav aria-label="Navegação principal"><a href="#ingredientes">Nossa receita</a><a href="#cardapio">Cardápio</a><a href="#sobre">Manifesto</a></nav><a className="header-cta" href="#cardapio">VER CARDÁPIO <span>↗</span></a></header>
    <main id="inicio">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="dot" /> BURGER ARTESANAL, SEM COMPLICAÇÃO</div><SplitText tag="h1" text="A fome tem um novo lugar favorito." textAlign="center" trigger="load" splitType="words" delay={65} className="hero-title" /><p>Ingredientes de verdade, fogo na medida e aquele primeiro pedaço que faz tudo valer a pena.</p><div className="hero-actions"><a className="button dark" href="#cardapio">EXPLORAR CARDÁPIO <span>↗</span></a><a className="text-link" href="#ingredientes">Conheça a receita ↓</a></div><div className="hero-note"><span className="stars">★★★★★</span><span>UMA EXPERIÊNCIA FEITA<br />PARA DAR VONTADE</span></div></div></section>
      <div className="ticker" aria-hidden="true"><span>FEITO NA BRASA ✳ BURGER DE VERDADE ✳ SEMPRE NO CAPRICHO ✳ FEITO NA BRASA ✳ BURGER DE VERDADE ✳</span></div>
      <section className="menu-section" id="cardapio"><div className="section-top"><div><div className="eyebrow"><span className="dot" /> ESCOLHA SEU FAVORITO</div><h2>O cardápio<span>.</span></h2></div><p>Para toda fome, um burger à altura.<br />Escolher só um é a parte difícil.</p></div><div className="menu-grid">{menu.map(item => <article className="menu-card" key={item.number}><div className="card-top"><span>{item.tag}</span><span>✳</span></div><div className="card-content"><span className="card-number">BURGER Nº {item.number}</span><h3>{item.name}</h3><p>{item.description}</p><div className="card-bottom"><span>A PARTIR DE <strong>R$ {item.price}</strong></span><a href="#aviso" aria-label={`Informações sobre ${item.name}`}>↗</a></div></div></article>)}</div><p className="disclaimer" id="aviso">Cardápio e preços ilustrativos. Esta página é uma demonstração e não realiza pedidos.</p></section>
      <section className="manifesto" id="ingredientes"><div className="manifesto-copy" id="sobre"><div className="eyebrow light">NOSSO MANIFESTO <span>✳</span></div><h2>Sem mistério.<br /><em>Só muito sabor.</em></h2><p>Acreditamos que as melhores coisas da vida são feitas com cuidado. Pão macio, ingredientes cheios de personalidade e vontade de fazer bem feito.</p><p>Essa é a nossa receita para transformar qualquer pausa em um momento especial.</p><a href="#cardapio" className="button cream">VOLTAR AO CARDÁPIO <span>↗</span></a></div></section>
      <section className="closing"><span>UMA BOA IDEIA PARA A SUA FOME</span><h2>Bateu aquela<br /><em>vontade?</em></h2><a href="#cardapio" className="button dark">VER O CARDÁPIO <span>↗</span></a></section>
    </main><footer><a className="logo footer-logo" href="#inicio">brasa<span>.</span><small>BURGER CLUB</small></a><p>Um projeto fictício, feito para despertar ideias.</p><a href="#inicio">VOLTAR AO TOPO ↑</a><div className="footer-bottom">© BRASA BURGER · PROJETO DEMONSTRATIVO <span>FEITO COM VONTADE.</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
