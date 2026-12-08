import { useEffect, useRef, useState } from 'react';
import RollText from '../components/RollText';
import Sheet from './Sheet';
import CardImage from '../components/CardImage';
import { COUPONS, DELIVERY_FEE, describeLine, formatPrice, useCart } from './cart';

// Sacola + checkout em etapas, dentro do mesmo painel lateral.
// Tudo é simulado: nenhum dado sai do navegador e nenhum pagamento é cobrado.
const STEPS = [
  { id: 'cart', label: 'Sacola' },
  { id: 'delivery', label: 'Entrega' },
  { id: 'payment', label: 'Pagamento' },
];

const digits = (value) => value.replace(/\D/g, '');
const maskPhone = (value) => {
  const d = digits(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};
const maskCep = (value) => {
  const d = digits(value).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
};

const emptyDelivery = { mode: 'entrega', name: '', phone: '', cep: '', street: '', number: '', district: '', complement: '' };

function validateDelivery(d) {
  const errors = {};
  if (d.name.trim().length < 2) errors.name = 'Informe seu nome.';
  if (digits(d.phone).length < 10) errors.phone = 'Telefone com DDD, só números.';
  if (d.mode === 'entrega') {
    if (digits(d.cep).length !== 8) errors.cep = 'CEP com 8 dígitos.';
    if (!d.street.trim()) errors.street = 'Informe a rua.';
    if (!d.number.trim()) errors.number = 'Informe o número.';
    if (!d.district.trim()) errors.district = 'Informe o bairro.';
  }
  return errors;
}

function Field({ label, error, className = '', ...props }) {
  const id = `campo-${props.name}`;
  return (
    <label className={`field ${className}`} htmlFor={id}>
      <span>{label}</span>
      <input id={id} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${id}-erro` : undefined} {...props} />
      {error && <small className="field-error" id={`${id}-erro`}>{error}</small>}
    </label>
  );
}

function Totals({ cart, mode }) {
  const { fee, total } = cart.totalFor(mode);
  return (
    <dl className="totals">
      <div><dt>Subtotal</dt><dd>{formatPrice(cart.subtotal)}</dd></div>
      {cart.discount > 0 && <div className="discount"><dt>Cupom {cart.coupon.code}</dt><dd>− {formatPrice(cart.discount)}</dd></div>}
      <div>
        <dt>{mode === 'retirada' ? 'Retirada na loja' : 'Entrega'}</dt>
        <dd>{fee > 0 ? formatPrice(fee) : mode === 'entrega' && cart.coupon?.freeDelivery ? <s>{formatPrice(DELIVERY_FEE)}</s> : 'Grátis'}</dd>
      </div>
      <div className="grand"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  );
}

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
);

function CartStep({ cart, mode, onNext, onBrowse }) {
  const [code, setCode] = useState('');
  const [couponError, setCouponError] = useState('');

  if (cart.lines.length === 0) {
    return (
      <div className="cart-empty">
        <p>Sua sacola está vazia.</p>
        <span>Escolha um burger e ele aparece aqui.</span>
        <button type="button" className="button primary" onClick={onBrowse}>Ver o cardápio</button>
      </div>
    );
  }

  const apply = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    if (cart.applyCoupon(code)) { setCode(''); setCouponError(''); }
    else setCouponError('Cupom inválido. Teste BRASA10 ou FRETEGRATIS.');
  };

  return (
    <>
      <ul className="cart-lines">
        {cart.lines.map(line => (
          <li key={line.key} className="cart-line">
            <CardImage src={line.item.image} alt="" category={line.item.category} className="cart-thumb" />
            <div className="cart-line-info">
              <strong>{line.item.name}</strong>
              {describeLine(line.item, line) && <span className="cart-line-desc">{describeLine(line.item, line)}</span>}
              {line.note && <span className="cart-line-desc">“{line.note}”</span>}
              <div className="cart-line-bottom">
                <div className="stepper small" role="group" aria-label={`Quantidade de ${line.item.name}`}>
                  <button type="button" onClick={() => cart.setQty(line.key, line.qty - 1)} aria-label={line.qty === 1 ? `Remover ${line.item.name}` : 'Diminuir quantidade'}>{line.qty === 1 ? <TrashIcon /> : '−'}</button>
                  <output>{line.qty}</output>
                  <button type="button" onClick={() => cart.setQty(line.key, line.qty + 1)} aria-label="Aumentar quantidade">+</button>
                </div>
                <span className="tabular">{formatPrice(line.total)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {cart.coupon ? (
        <div className="coupon-applied">
          <span>Cupom <strong>{cart.coupon.code}</strong> · {cart.coupon.label}</span>
          <button type="button" className="text-button" onClick={cart.removeCoupon}>Remover</button>
        </div>
      ) : (
        <form className="coupon" onSubmit={apply}>
          <Field label="Cupom de desconto" name="cupom" value={code} onChange={e => { setCode(e.target.value); setCouponError(''); }} placeholder={`Ex.: ${Object.keys(COUPONS)[0]}`} autoComplete="off" error={couponError} />
          <button type="submit" className="button ghost">Aplicar</button>
        </form>
      )}

      <div className="drawer-footer">
        <Totals cart={cart} mode={mode} />
        <button type="button" className="button primary wide" onClick={onNext}><RollText>Continuar</RollText><span className="go-arrow" aria-hidden="true">→</span></button>
      </div>
    </>
  );
}

function DeliveryStep({ cart, delivery, setDelivery, onNext }) {
  const [errors, setErrors] = useState({});
  const [cepFilled, setCepFilled] = useState(false);
  const set = (name) => (e) => {
    const raw = e.target.value;
    const value = name === 'phone' ? maskPhone(raw) : name === 'cep' ? maskCep(raw) : raw;
    const next = { ...delivery, [name]: value };
    // "Busca" de CEP simulada: preenche um endereço fictício ao completar os 8 dígitos.
    if (name === 'cep' && digits(value).length === 8 && !delivery.street) {
      next.street = 'Rua das Brasas';
      next.district = delivery.district || 'Centro';
      setCepFilled(true);
    }
    setDelivery(next);
    if (errors[name]) setErrors(err => ({ ...err, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validateDelivery(delivery);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`campo-${first}`)?.focus();
    else onNext();
  };

  return (
    <form className="checkout-form" onSubmit={submit} noValidate>
      <fieldset className="segmented" aria-label="Como você quer receber?">
        {[['entrega', 'Entrega', `${formatPrice(DELIVERY_FEE)} · 35–45 min`], ['retirada', 'Retirar na loja', 'Grátis · 20 min']].map(([value, label, hint]) => (
          <label key={value} className="segment">
            <input type="radio" name="modo" value={value} checked={delivery.mode === value} onChange={() => setDelivery(d => ({ ...d, mode: value }))} />
            <strong>{label}</strong><span>{hint}</span>
          </label>
        ))}
      </fieldset>

      <div className="field-grid">
        <Field label="Nome" name="name" value={delivery.name} onChange={set('name')} autoComplete="name" error={errors.name} className="span-2" />
        <Field label="Telefone (WhatsApp)" name="phone" value={delivery.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel-national" placeholder="(11) 90000-0000" error={errors.phone} className="span-2" />
        {delivery.mode === 'entrega' ? <>
          <Field label="CEP" name="cep" value={delivery.cep} onChange={set('cep')} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" error={errors.cep} />
          <Field label="Número" name="number" value={delivery.number} onChange={set('number')} inputMode="numeric" error={errors.number} />
          {cepFilled && <p className="field-hint span-2">Endereço preenchido pelo CEP (simulado). Confira abaixo.</p>}
          <Field label="Rua" name="street" value={delivery.street} onChange={set('street')} autoComplete="address-line1" error={errors.street} className="span-2" />
          <Field label="Bairro" name="district" value={delivery.district} onChange={set('district')} error={errors.district} />
          <Field label="Complemento" name="complement" value={delivery.complement} onChange={set('complement')} placeholder="Opcional" autoComplete="address-line2" />
        </> : (
          <p className="pickup-info span-2"><strong>Brasa Burger · Loja demonstrativa</strong><br />Av. Fictícia, 1000 · aberto das 18h às 23h30</p>
        )}
      </div>

      <div className="drawer-footer">
        <Totals cart={cart} mode={delivery.mode} />
        <button type="submit" className="button primary wide"><RollText>Ir para o pagamento</RollText><span className="go-arrow" aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}

const PAYMENTS = [
  { id: 'pix', label: 'Pix', hint: 'Aprovação na hora' },
  { id: 'cartao', label: 'Cartão na entrega', hint: 'Crédito ou débito na maquininha' },
  { id: 'dinheiro', label: 'Dinheiro', hint: 'Levamos o troco' },
];

function PaymentStep({ cart, delivery, onPlace }) {
  const [method, setMethod] = useState('pix');
  const [change, setChange] = useState('');
  const [placing, setPlacing] = useState(false);
  const { total } = cart.totalFor(delivery.mode);
  const changeValue = Number(change.replace(/\./g, '').replace(',', '.')) || 0;
  const changeError = method === 'dinheiro' && change && changeValue < total ? `O troco precisa ser para mais de ${formatPrice(total)}.` : '';

  const submit = (e) => {
    e.preventDefault();
    if (changeError || placing) return;
    setPlacing(true);
    // Simula o envio do pedido.
    setTimeout(() => onPlace({ method, change: method === 'dinheiro' && changeValue ? changeValue : null }), 900);
  };

  return (
    <form className="checkout-form" onSubmit={submit} noValidate>
      <fieldset className="pay-options" aria-label="Forma de pagamento">
        {PAYMENTS.map(p => (
          <label key={p.id} className="option pay-option">
            <input type="radio" name="pagamento" checked={method === p.id} onChange={() => setMethod(p.id)} />
            <span className="option-label"><strong>{p.label}</strong><span>{p.hint}</span></span>
          </label>
        ))}
      </fieldset>
      {method === 'dinheiro' && (
        <Field label="Troco para quanto?" name="change" value={change} onChange={e => setChange(e.target.value.replace(/[^\d,.]/g, ''))} inputMode="decimal" placeholder="Ex.: 100,00 (opcional)" error={changeError} />
      )}

      <div className="review">
        <h3>Resumo</h3>
        <ul>
          {cart.lines.map(l => <li key={l.key}><span>{l.qty}× {l.item.name}</span><span className="tabular">{formatPrice(l.total)}</span></li>)}
        </ul>
        <p>{delivery.mode === 'entrega'
          ? <>Entregar para <strong>{delivery.name}</strong> em {delivery.street}, {delivery.number}{delivery.complement && ` (${delivery.complement})`} · {delivery.district}</>
          : <>Retirada na loja por <strong>{delivery.name}</strong></>}
        </p>
      </div>

      <div className="drawer-footer">
        <Totals cart={cart} mode={delivery.mode} />
        <p className="demo-note">Demonstração: nenhum pedido é enviado e nada é cobrado.</p>
        <button type="submit" className="button primary wide" disabled={placing} aria-busy={placing}>
          {placing ? <span className="placing"><span className="spinner" aria-hidden="true" />Enviando pedido…</span> : <><RollText>Fazer pedido</RollText><span className="tabular">{formatPrice(total)}</span></>}
        </button>
      </div>
    </form>
  );
}

// Etapas do acompanhamento; avançam sozinhas para simular a cozinha.
const TRACK_INTERVAL = 5000;
const trackStages = (mode) => [
  { label: 'Pedido recebido', hint: 'A loja confirmou seu pedido.' },
  { label: 'Na brasa', hint: 'Seu burger está na grelha.' },
  { label: 'Montando', hint: 'Camada por camada, no capricho.' },
  mode === 'entrega'
    ? { label: 'Saiu para entrega', hint: 'O entregador está a caminho.' }
    : { label: 'Pronto para retirar', hint: 'Pode vir buscar no balcão.' },
  { label: mode === 'entrega' ? 'Entregue' : 'Retirado', hint: 'Bom apetite!' },
];

function DoneStep({ order, onClose }) {
  const stages = trackStages(order.mode);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage >= stages.length - 1) return;
    const timer = setTimeout(() => setStage(s => s + 1), TRACK_INTERVAL);
    return () => clearTimeout(timer);
  }, [stage, stages.length]);

  return (
    <div className="done">
      <div className="done-badge" aria-hidden="true">✓</div>
      <p className="done-number">Pedido <strong>{order.number}</strong></p>
      <p className="done-eta">{order.mode === 'entrega' ? 'Chega em 35–45 min' : 'Pronto em cerca de 20 min'} · {formatPrice(order.total)} no {order.methodLabel.toLowerCase()}</p>
      {order.method === 'pix' && <p className="demo-note">Em um pedido real, o QR Code do Pix apareceria aqui.</p>}
      {order.change && <p className="demo-note">Troco para {formatPrice(order.change)}.</p>}

      <ol className="tracker" aria-label="Acompanhamento do pedido">
        {stages.map((s, i) => (
          <li key={s.label} data-state={i < stage ? 'done' : i === stage ? 'current' : 'next'} aria-current={i === stage ? 'step' : undefined}>
            <span className="tracker-dot" aria-hidden="true" />
            <div><strong>{s.label}</strong>{i === stage && <span>{s.hint}</span>}</div>
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">{stages[stage].label}</p>

      <div className="drawer-footer">
        <p className="demo-note">Acompanhamento simulado: as etapas avançam sozinhas a cada poucos segundos.</p>
        <button type="button" className="button ghost wide" onClick={onClose}>Voltar ao site</button>
      </div>
    </div>
  );
}

export default function CartDrawer({ onClose }) {
  const cart = useCart();
  const sheet = useRef(null);
  const heading = useRef(null);
  const [step, setStep] = useState('cart');
  const [delivery, setDelivery] = useState(emptyDelivery);
  const [order, setOrder] = useState(null);
  const stepIndex = STEPS.findIndex(s => s.id === step);

  // Ao trocar de etapa, o foco vai para o título (leitor de tela anuncia a nova etapa).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heading.current?.focus();
    heading.current?.closest('.drawer-body')?.scrollTo({ top: 0 });
  }, [step]);

  const place = ({ method, change }) => {
    const { total } = cart.totalFor(delivery.mode);
    setOrder({
      number: `#BB-${Math.floor(1000 + Math.random() * 9000)}`,
      mode: delivery.mode,
      total,
      method,
      methodLabel: PAYMENTS.find(p => p.id === method).label,
      change,
    });
    cart.clear();
    setStep('done');
  };

  const titles = { cart: 'Sua sacola', delivery: 'Entrega', payment: 'Pagamento', done: 'Pedido confirmado!' };

  return (
    <Sheet ref={sheet} variant="drawer" onClose={onClose} labelledBy="sacola-titulo">
      <div className="drawer">
        <header className="drawer-header">
          {stepIndex > 0 && (
            <button type="button" className="back-button" onClick={() => setStep(STEPS[stepIndex - 1].id)} aria-label={`Voltar para ${STEPS[stepIndex - 1].label}`}>←</button>
          )}
          <h2 id="sacola-titulo" ref={heading} tabIndex={-1}>{titles[step]}</h2>
          {step !== 'done' && cart.lines.length > 0 && (
            <ol className="steps" aria-label="Etapas do pedido">
              {STEPS.map((s, i) => <li key={s.id} data-state={i < stepIndex ? 'done' : i === stepIndex ? 'current' : 'next'} aria-current={i === stepIndex ? 'step' : undefined}>{s.label}</li>)}
            </ol>
          )}
        </header>
        <div className="drawer-body">
          {step === 'cart' && <CartStep cart={cart} mode={delivery.mode} onNext={() => setStep('delivery')} onBrowse={() => sheet.current.close()} />}
          {step === 'delivery' && <DeliveryStep cart={cart} delivery={delivery} setDelivery={setDelivery} onNext={() => setStep('payment')} />}
          {step === 'payment' && <PaymentStep cart={cart} delivery={delivery} onPlace={place} />}
          {step === 'done' && order && <DoneStep order={order} onClose={() => sheet.current.close()} />}
        </div>
      </div>
    </Sheet>
  );
}
