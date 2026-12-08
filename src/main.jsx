import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import SplitText from './SplitText';
// Versão do vídeo original reencodada com keyframe a cada 4 quadros (ver CLAUDE.md):
// buscas para trás deixam de decodificar o vídeo inteiro desde o início.
import videoSrc from './assets/burger-scrub.mp4';
import posterSrc from './assets/burger-poster.jpg';
import mobileBackground from './assets/mobile/burger-fundo.jpg';
import burgerAssembled from './assets/mobile/montado.jpg';
import burgerExploded from './assets/mobile/explodido.jpg';
import { menu } from './data/menu';
import { pickMenu } from './dev/menuFixtures';
import { Logo } from './components/Brand';
import Menu from './components/Menu';
import RevealTitle from './components/RevealTitle';
import RollText from './components/RollText';
import { CartProvider, formatPrice, useCart } from './order/cart';
import ProductDialog from './order/ProductDialog';
import CartDrawer from './order/CartDrawer';
import './style.css';
import './order/order.css';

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
    <RevealTitle id="receita-titulo" lines={[{ text: 'Cada camada' }, { text: 'no seu lugar.', accent: true }]} />
    <div className="exploded-frame" ref={frame}>
      <img src={burgerAssembled} alt="" width="1000" height="904" loading="lazy" decoding="async" />
      <img ref={exploded} src={burgerExploded} alt="Vista explodida do burger: pão, molho, alface, tomate, cheddar e carne separados" width="1000" height="904" loading="lazy" decoding="async" />
    </div>
    <p>Pão brioche · molho da casa · alface · tomate · cheddar · burger artesanal</p>
  </section>;
}

// A seta sai pelo canto e volta pelo lado oposto no hover (o recorte fica no .arrow).
const Arrow = ({ children = '↗' }) => <span className="arrow" aria-hidden="true"><span>{children}</span></span>;
const tickerText = 'FEITO NA BRASA ✳ BURGER DE VERDADE ✳ SEMPRE NO CAPRICHO ✳ ';


// Botão da sacola no header; o número "pula" quando um item entra.
function CartButton({ onOpen }) {
  const { count } = useCart();
  // A sacola só balança quando o número muda depois da primeira renderização
  // (uma sacola salva no navegador não deve animar ao abrir a página).
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; }, []);
  return (
    <button type="button" className="cart-button" onClick={onOpen} aria-label={`Abrir sacola, ${count} ${count === 1 ? 'item' : 'itens'}`}>
      <svg key={`bag-${count}`} className={mounted.current ? 'bag-bump' : undefined} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span className="cart-button-label">Sacola</span>
      {count > 0 && <span className="cart-count" key={count}>{count}</span>}
    </button>
  );
}

// Barra flutuante no celular quando a sacola tem itens.
function CartBar({ onOpen, hidden }) {
  const { count, subtotal } = useCart();
  if (count === 0) return null;
  return (
    <button type="button" className="cart-bar" data-hidden={hidden || undefined} onClick={onOpen}>
      <span className="cart-bar-count">{count}</span>
      <span>Ver sacola</span>
      <span className="tabular">{formatPrice(subtotal)}</span>
    </button>
  );
}

function App() {
  const items = import.meta.env.DEV ? pickMenu(menu, dataMode) : menu;
  return <CartProvider menu={items}><Page items={items} /></CartProvider>;
}

function Page({ items }) {
  const mobile = useMediaQuery(PORTRAIT_QUERY);
  const [product, setProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  // Último item adicionado: o botão do cartão mostra "Na sacola" por um instante.
  const [added, setAdded] = useState(null);
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(null), 1800);
    return () => clearTimeout(t);
  }, [added]);

  return <>
    {mobile ? <MobileBackground /> : <ScrollBurger />}
    <DataToggle />
    <div className="demo-banner">PROJETO DEMONSTRATIVO · MARCA, CARDÁPIO, PREÇOS E PEDIDOS FICTÍCIOS</div>

    <header className="header">
      <Logo />
      <nav className="nav" aria-label="Navegação principal">
        <a href="#cardapio">Cardápio</a>
        <a href="#manifesto">Manifesto</a>
      </nav>
      <CartButton onOpen={() => setCartOpen(true)} />
    </header>

    <main id="inicio">
      <section className="hero">
        <div className="hero-copy scrim">
          <div className="eyebrow"><span className="dot" /> Burger artesanal, sem complicação</div>
          <SplitText tag="h1" text="A fome tem um novo lugar favorito." textAlign="center" trigger="load" splitType="words" delay={65} className="hero-title" />
          <p>Ingredientes de verdade, fogo na medida e aquele primeiro pedaço que faz tudo valer a pena.</p>
          <div className="hero-actions">
            <a className="button primary" href="#cardapio"><RollText>FAZER MEU PEDIDO</RollText> <Arrow /></a>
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

      <Menu items={items} onSelect={setProduct} addedId={added?.id} />

      <section className="manifesto" id="manifesto">
        <div className="manifesto-copy scrim">
          <div className="eyebrow light">Nosso manifesto <span aria-hidden="true">✳</span></div>
          <RevealTitle lines={[{ text: 'Sem mistério.' }, { text: 'Só muito sabor.', accent: true }]} />
          <p>Acreditamos que as melhores coisas da vida são feitas com cuidado. Pão macio, ingredientes cheios de personalidade e vontade de fazer bem feito.</p>
          <p>Essa é a nossa receita para transformar qualquer pausa em um momento especial.</p>
          <a href="#cardapio" className="button ghost"><RollText>VOLTAR AO CARDÁPIO</RollText> <Arrow /></a>
        </div>
      </section>

      <section className="closing">
        <div className="scrim closing-copy">
          <span className="eyebrow">Uma boa ideia para a sua fome</span>
          <RevealTitle lines={[{ text: 'Bateu aquela' }, { text: 'vontade?', accent: true }]} />
          <a href="#cardapio" className="button primary"><RollText>MONTAR MEU PEDIDO</RollText> <Arrow /></a>
        </div>
      </section>
    </main>

    <footer>
      <Logo label="Brasa Burger, voltar ao início" />
      <p>Um projeto fictício, feito para despertar ideias.</p>
      <a className="footer-top" href="#inicio">VOLTAR AO TOPO ↑</a>
      <div className="footer-bottom"><span>© BRASA BURGER · PROJETO DEMONSTRATIVO</span><span>FEITO COM VONTADE.</span></div>
    </footer>

    <CartBar onOpen={() => setCartOpen(true)} hidden={cartOpen || product !== null} />
    {product && <ProductDialog item={product} onClose={() => setProduct(null)} onAdded={() => setAdded({ id: product.id, at: Date.now() })} />}
    <p className="sr-only" aria-live="polite">{added ? `${items.find(i => i.id === added.id)?.name} adicionado à sacola` : ''}</p>
    {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
