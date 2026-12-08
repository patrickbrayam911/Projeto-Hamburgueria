import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplitText from './SplitText';
// Versão do vídeo original reencodada com keyframe a cada 4 quadros (ver CLAUDE.md):
// buscas para trás deixam de decodificar o vídeo inteiro desde o início.
import videoSrc from './assets/burger-scrub.mp4';
import posterSrc from './assets/burger-poster.jpg';
import burger01 from './assets/menu/burger-01.jpg';
import burger02 from './assets/menu/burger-02.jpg';
import burger03 from './assets/menu/burger-03.jpg';
import mobileBackground from './assets/mobile/burger-fundo.jpg';
import burgerAssembled from './assets/mobile/montado.jpg';
import burgerExploded from './assets/mobile/explodido.jpg';
import { pickMenu } from './dev/menuFixtures';
import './style.css';

const menu = [
  { number: '01', name: 'O Clássico', description: 'Pão brioche, burger artesanal, queijo cheddar, alface e nosso molho da casa.', price: 32, tag: 'O FAVORITO', image: burger01, alt: 'Burger com pão de gergelim, cheddar derretido, tomate, alface e molho da casa' },
  { number: '02', name: 'Brasa Bacon', description: 'Burger suculento, cheddar derretido, bacon crocante e cebola caramelizada.', price: 38, tag: 'MAIS PEDIDO', image: burger02, alt: 'Burger com cheddar derretido, bacon crocante e cebola caramelizada' },
  { number: '03', name: 'Verde da Casa', description: 'Burger vegetal, queijo, folhas frescas, tomate e maionese de ervas.', price: 35, tag: 'VEGETARIANO', image: burger03, alt: 'Burger vegetal com queijo, folhas frescas, tomate e maionese de ervas' },
];

// Seletor de dados de teste (break-ui), só em desenvolvimento.
const DATA_MODES = ['demo', 'worst', 'empty', 'one'];
const dataMode = import.meta.env.DEV ? new URLSearchParams(location.search).get('data') ?? 'demo' : 'demo';

function DataToggle() {
  if (!import.meta.env.DEV) return null;
  return <nav className="dev-toggle" aria-label="Dados de teste (dev)">
    {DATA_MODES.map(mode => <a key={mode} href={`?data=${mode}#cardapio`} aria-current={mode === dataMode ? 'true' : undefined}>{mode}</a>)}
  </nav>;
}

const FPS = 24;
// Constante de tempo da suavização do scrub, em ms: suaviza a rolagem em degraus
// da roda do mouse. Baseada em tempo para ter a mesma resposta em telas de 60 e 120 Hz.
const SCRUB_TIME_CONSTANT = 75;

const priceFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

// Celular em pé: sem vídeo. Foto fixa de fundo + seção da vista explodida (ver CLAUDE.md).
const PORTRAIT_QUERY = '(orientation: portrait) and (max-aspect-ratio: 4 / 5)';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

function ScrollBurger() {
  const video = useRef(null);
  const [fallback, setFallback] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || fallback) return;
    const element = video.current;
    if (!element) return;
    let raf = 0;
    let current = -1;
    let lastTime = 0;

    const targetProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      return range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    };

    const tick = (now) => {
      raf = 0;
      if (element.readyState < 1 || !element.duration) return;
      // Após uma pausa, considera um quadro de 60 Hz para não saltar de uma vez.
      const dt = lastTime && now - lastTime < 100 ? now - lastTime : 1000 / 60;
      lastTime = now;
      const target = targetProgress();
      const alpha = 1 - Math.exp(-dt / SCRUB_TIME_CONSTANT);
      current = current < 0 ? target : current + (target - current) * alpha;
      if (Math.abs(target - current) < 0.0005) current = target;

      const lastFrame = Math.max(0, Math.round(element.duration * FPS) - 1);
      const time = Math.round(current * lastFrame) / FPS;
      // Só busca quando o quadro anterior terminou de decodificar.
      if (!element.seeking && Math.abs(element.currentTime - time) >= 1 / (FPS * 2)) {
        element.currentTime = time;
      }
      if (current !== target) schedule();
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };

    // Celulares (principalmente iOS) ignoram preload="auto" e só carregam o vídeo após play().
    // Um play()+pause() mudo destrava o carregamento; repete no primeiro toque se for bloqueado.
    const unlock = () => {
      if (element.readyState >= 2) return;
      const attempt = element.play();
      if (attempt) attempt.then(() => { element.pause(); schedule(); }).catch(() => {});
    };
    unlock();
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    element.addEventListener('loadedmetadata', schedule);
    element.addEventListener('seeked', schedule);
    schedule();
    return () => {
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      element.removeEventListener('loadedmetadata', schedule);
      element.removeEventListener('seeked', schedule);
      cancelAnimationFrame(raf);
    };
  }, [reduced, fallback]);

  return (
    <div className="page-background" aria-hidden="true" style={{ '--poster': `url(${posterSrc})` }}>
      {!fallback && <video ref={video} src={videoSrc} poster={posterSrc} muted playsInline preload="auto" onError={() => setFallback(true)} />}
    </div>
  );
}

// Celular: o vídeo 16:9 não se adapta bem à tela em pé (fica pequeno ou cortado) e pesa 7,5 MB
// no 4G. No lugar dele, uma foto fixa de fundo (sem custo por quadro) ...
function MobileBackground() {
  return <div className="page-background mobile" aria-hidden="true" style={{ '--poster': `url(${mobileBackground})` }} />;
}

// ... e a vista explodida numa seção própria: a foto do burger montado se desfaz na do
// burger explodido conforme a seção sobe na tela. Só opacidade (composição), escrita direto
// no estilo, sem re-render. Com movimento reduzido mostra direto a vista explodida.
function ExplodedView() {
  const frame = useRef(null);
  const exploded = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const img = exploded.current;
    if (reduced) { img.style.opacity = 1; return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = frame.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      // 0 com o centro da foto a 80% da altura da tela, 1 quando chega a 40%.
      const progress = (window.innerHeight * 0.8 - center) / (window.innerHeight * 0.4);
      img.style.opacity = Math.min(1, Math.max(0, progress)).toFixed(3);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return <section className="exploded-view" aria-labelledby="receita-titulo">
    <div className="eyebrow"><span className="dot" /> A receita, camada por camada</div>
    <h2 id="receita-titulo">Cada camada<br /><em>no seu lugar.</em></h2>
    <div className="exploded-frame" ref={frame}>
      <img src={burgerAssembled} alt="" width="1000" height="904" loading="lazy" decoding="async" />
      <img ref={exploded} src={burgerExploded} alt="Vista explodida do burger: pão, molho, alface, tomate, cheddar e carne separados" width="1000" height="904" loading="lazy" decoding="async" />
    </div>
    <p>Pão brioche · molho da casa · alface · tomate · cheddar · burger artesanal</p>
  </section>;
}

function CardImage({ src, alt }) {
  const [failed, setFailed] = useState(!src);
  return <div className="card-image" data-empty={failed || undefined}>
    {failed
      ? <span aria-hidden="true">✳</span>
      : <img src={src} alt={alt} width="1000" height="750" loading="lazy" decoding="async" onError={() => setFailed(true)} />}
  </div>;
}

const Arrow = ({ children = '↗' }) => <span className="arrow" aria-hidden="true">{children}</span>;
const tickerText = 'FEITO NA BRASA ✳ BURGER DE VERDADE ✳ SEMPRE NO CAPRICHO ✳ ';

function App() {
  const items = import.meta.env.DEV ? pickMenu(menu, dataMode) : menu;
  const mobile = useMediaQuery(PORTRAIT_QUERY);
  return <>
    {mobile ? <MobileBackground /> : <ScrollBurger />}
    <DataToggle />
    <div className="demo-banner">PROJETO DEMONSTRATIVO · MARCA, CARDÁPIO E PREÇOS FICTÍCIOS</div>

    <header className="header">
      <a className="logo" href="#inicio" aria-label="Brasa Burger, início">brasa<span>.</span><small>BURGER CLUB</small></a>
      <nav className="nav" aria-label="Navegação principal">
        <a href="#cardapio">Cardápio</a>
        <a href="#manifesto">Manifesto</a>
      </nav>
      <a className="button ghost" href="#cardapio">VER CARDÁPIO <Arrow /></a>
    </header>

    <main id="inicio">
      <section className="hero">
        <div className="hero-copy scrim">
          <div className="eyebrow"><span className="dot" /> Burger artesanal, sem complicação</div>
          <SplitText tag="h1" text="A fome tem um novo lugar favorito." textAlign="center" trigger="load" splitType="words" delay={65} className="hero-title" />
          <p>Ingredientes de verdade, fogo na medida e aquele primeiro pedaço que faz tudo valer a pena.</p>
          <div className="hero-actions">
            <a className="button primary" href="#cardapio">EXPLORAR CARDÁPIO <Arrow /></a>
            <a className="text-link" href="#manifesto">Conheça a receita ↓</a>
          </div>
          <div className="hero-note"><span className="stars" aria-hidden="true">★★★★★</span><span>UMA EXPERIÊNCIA FEITA<br />PARA DAR VONTADE</span></div>
        </div>
      </section>

      {mobile && <ExplodedView />}

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 4 }, (_, i) => <span key={i}>{tickerText}</span>)}
        </div>
      </div>

      <section className="menu-section" id="cardapio">
        <div className="section-top scrim">
          <div className="eyebrow"><span className="dot" /> Escolha seu favorito</div>
          <h2>O cardápio<span>.</span></h2>
          <p>Para toda fome, um burger à altura. Escolher só um é a parte difícil.</p>
        </div>
        {items.length === 0 && <p className="menu-empty">O cardápio está sendo preparado. Volte daqui a pouco.</p>}
        <div className="menu-grid">
          {items.map(item => (
            <article className="menu-card" key={item.number}>
              <div className="card-top"><span>{item.tag}</span><span aria-hidden="true">✳</span></div>
              <CardImage src={item.image} alt={item.alt} />
              <span className="card-number">BURGER Nº {item.number}</span>
              <h3>{item.name}</h3>
              <p className="card-description" title={item.description}>{item.description}</p>
              <div className="card-bottom">
                <span className="price">A PARTIR DE <strong>{priceFormat.format(item.price)}</strong></span>
                <a className="card-cta" href="#aviso" aria-label={`Quero o ${item.name} (demonstração, sem pedidos)`}>Quero esse <Arrow /></a>
              </div>
            </article>
          ))}
        </div>
        <p className="disclaimer" id="aviso">Cardápio e preços ilustrativos. Esta página é uma demonstração e não realiza pedidos.</p>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="manifesto-copy scrim">
          <div className="eyebrow light">Nosso manifesto <span aria-hidden="true">✳</span></div>
          <h2>Sem mistério.<br /><em>Só muito sabor.</em></h2>
          <p>Acreditamos que as melhores coisas da vida são feitas com cuidado. Pão macio, ingredientes cheios de personalidade e vontade de fazer bem feito.</p>
          <p>Essa é a nossa receita para transformar qualquer pausa em um momento especial.</p>
          <a href="#cardapio" className="button ghost">VOLTAR AO CARDÁPIO <Arrow /></a>
        </div>
      </section>

      <section className="closing">
        <div className="scrim" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="eyebrow">Uma boa ideia para a sua fome</span>
          <h2>Bateu aquela<br /><em>vontade?</em></h2>
          <a href="#cardapio" className="button primary">VER O CARDÁPIO <Arrow /></a>
        </div>
      </section>
    </main>

    <footer>
      <a className="logo" href="#inicio">brasa<span>.</span><small>BURGER CLUB</small></a>
      <p>Um projeto fictício, feito para despertar ideias.</p>
      <a className="footer-top" href="#inicio">VOLTAR AO TOPO ↑</a>
      <div className="footer-bottom"><span>© BRASA BURGER · PROJETO DEMONSTRATIVO</span><span>FEITO COM VONTADE.</span></div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
