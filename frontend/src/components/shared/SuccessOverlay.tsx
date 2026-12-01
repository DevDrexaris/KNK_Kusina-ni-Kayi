import { Check } from 'lucide-react';
import { useEffect } from 'react';

export function SuccessOverlay({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1500);
    return () => window.clearTimeout(t);
  }, [onDone]);
  return (
    <div className="success-overlay">
      <div className="success-card">
        <div className="success-check">
          <Check />
        </div>
        <strong>{message}</strong>
        <small>Returning to the account list…</small>
      </div>
    </div>
  );
}
