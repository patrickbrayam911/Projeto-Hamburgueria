import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Janela modal sobre <dialog> nativo: foco preso, Esc e leitor de tela de graça.
// Entra e sai animada; a saída é mais rápida que a entrada (o usuário já decidiu).
// variant="dialog": centralizada no desktop. variant="drawer": painel à direita no desktop.
// Em telas estreitas as duas viram bottom sheet.
const EXIT_MS = 180;

const Sheet = forwardRef(function Sheet({ onClose, variant = 'dialog', labelledBy, children }, ref) {
  const dialog = useRef(null);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);

  useEffect(() => {
    const el = dialog.current;
    if (!el.open) el.showModal();
    return () => { if (el.open) el.close(); };
  }, []);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setClosing(true);
    setTimeout(onClose, reduced ? 0 : EXIT_MS);
  }, [onClose]);

  useImperativeHandle(ref, () => ({ close }), [close]);

  return (
    <dialog
      ref={dialog}
      className={`sheet sheet-${variant}`}
      data-closing={closing || undefined}
      aria-labelledby={labelledBy}
      onCancel={(e) => { e.preventDefault(); close(); }}
      // Clique fora do painel cai no próprio <dialog> (o ::backdrop pertence a ele).
      onClick={(e) => { if (e.target === dialog.current) close(); }}
    >
      <div className="sheet-panel">
        <button type="button" className="sheet-close" onClick={close} aria-label="Fechar">✕</button>
        {children}
      </div>
    </dialog>
  );
});

export default Sheet;
