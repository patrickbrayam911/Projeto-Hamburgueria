import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

// Sacola do sistema de pedidos demonstrativo. Nada é enviado: o pedido é simulado.
// A sacola fica salva no localStorage para sobreviver a um recarregamento da página.

export const priceFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatPrice = (value) => priceFormat.format(value);

export const DELIVERY_FEE = 6.9;
// Cupons fictícios para mostrar o fluxo de desconto.
export const COUPONS = {
  BRASA10: { label: '10% de desconto', apply: (subtotal) => Math.round(subtotal * 10) / 100 },
  FRETEGRATIS: { label: 'Entrega grátis', freeDelivery: true, apply: () => 0 },
};

const STORAGE_KEY = 'brasa-cart-v1';

// Preço unitário = base + opções escolhidas com acréscimo.
export function unitPrice(item, selections) {
  let total = item.price;
  for (const group of item.options) {
    for (const choiceId of selections[group.id] ?? []) {
      total += group.choices.find(c => c.id === choiceId)?.price ?? 0;
    }
  }
  return total;
}

// Texto curto das escolhas para mostrar na sacola ("Ao ponto · + Bacon crocante · sem Tomate").
export function describeLine(item, line) {
  const parts = [];
  for (const group of item.options) {
    for (const choiceId of line.selections[group.id] ?? []) {
      const choice = group.choices.find(c => c.id === choiceId);
      if (choice) parts.push(group.type === 'multi' ? `+ ${choice.label}` : choice.label);
    }
  }
  for (const ingredient of line.removed) parts.push(`sem ${ingredient}`);
  return parts.join(' · ');
}

const lineKey = (itemId, selections, removed, note) => JSON.stringify([itemId, selections, [...removed].sort(), note.trim()]);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.lines)) return { lines: saved.lines, coupon: saved.coupon ?? null };
  } catch { /* sacola corrompida ou bloqueada: começa vazia */ }
  return { lines: [], coupon: null };
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { itemId, selections, removed, note, qty } = action;
      const key = lineKey(itemId, selections, removed, note);
      const existing = state.lines.find(l => l.key === key);
      const lines = existing
        ? state.lines.map(l => (l.key === key ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
        : [...state.lines, { key, itemId, selections, removed, note: note.trim(), qty }];
      return { ...state, lines };
    }
    case 'qty':
      return {
        ...state,
        lines: action.qty <= 0
          ? state.lines.filter(l => l.key !== action.key)
          : state.lines.map(l => (l.key === action.key ? { ...l, qty: Math.min(99, action.qty) } : l)),
      };
    case 'coupon':
      return { ...state, coupon: action.code };
    case 'clear':
      return { lines: [], coupon: null };
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ menu, children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* modo privado */ }
  }, [state]);

  const value = useMemo(() => {
    const byId = new Map(menu.map(item => [item.id, item]));
    // Linhas cujo produto saiu do cardápio são ignoradas.
    const lines = state.lines
      .map(line => ({ ...line, item: byId.get(line.itemId) }))
      .filter(line => line.item)
      .map(line => ({ ...line, unit: unitPrice(line.item, line.selections), total: unitPrice(line.item, line.selections) * line.qty }));
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
    const coupon = state.coupon && COUPONS[state.coupon] ? { code: state.coupon, ...COUPONS[state.coupon] } : null;
    const discount = coupon ? coupon.apply(subtotal) : 0;

    return {
      lines, count, subtotal, coupon, discount,
      totalFor: (mode) => {
        const fee = mode === 'entrega' && !coupon?.freeDelivery ? DELIVERY_FEE : 0;
        return { fee, total: Math.max(0, subtotal - discount) + fee };
      },
      add: (payload) => dispatch({ type: 'add', ...payload }),
      setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        if (!COUPONS[normalized]) return false;
        dispatch({ type: 'coupon', code: normalized });
        return true;
      },
      removeCoupon: () => dispatch({ type: 'coupon', code: null }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [state, menu]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
