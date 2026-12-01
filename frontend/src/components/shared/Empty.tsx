import { ChefHat } from 'lucide-react';

export function Empty({ text }: { text: string }) {
  return (
    <div className="empty">
      <ChefHat />
      <h3>{text}</h3>
      <p>Try another section or check back soon.</p>
    </div>
  );
}
