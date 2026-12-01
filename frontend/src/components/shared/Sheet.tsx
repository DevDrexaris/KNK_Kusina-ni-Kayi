import { useRef, useState, type ReactNode } from 'react';

export function Sheet({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const start = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  const [closing, setClosing] = useState(false);
  const close = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 260);
  };
  return (
    <div className={`sheet-backdrop${closing ? ' closing' : ''}`} onClick={close}>
      <div
        className="bottom-sheet"
        style={{ transform: `translateY(${offset}px)` }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientY;
        }}
        onTouchMove={(e) => {
          if (start.current !== null) setOffset(Math.max(0, e.touches[0].clientY - start.current));
        }}
        onTouchEnd={() => {
          if (offset > 90) close();
          else setOffset(0);
          start.current = null;
        }}
      >
        <div className="sheet-handle" />
        {children}
      </div>
    </div>
  );
}
