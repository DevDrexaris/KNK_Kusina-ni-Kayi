import { type MouseEvent } from 'react';

export function flyToCart(event: MouseEvent<HTMLButtonElement>) {
  const source = event.currentTarget
    .closest<HTMLElement>('.product-card')
    ?.querySelector<HTMLElement>('.food-art');
  const target = document.querySelector<HTMLElement>('.top-cart');
  if (!source || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const start = source.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const clone = source.cloneNode(true) as HTMLElement;
  const size = Math.min(start.width, start.height, 110);
  Object.assign(clone.style, {
    position: 'fixed',
    left: `${start.left + (start.width - size) / 2}px`,
    top: `${start.top + (start.height - size) / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    overflow: 'hidden',
    borderRadius: '12px',
    zIndex: '10001',
    pointerEvents: 'none',
    boxShadow: '0 8px 18px rgba(40,89,67,.25)',
  });
  document.body.appendChild(clone);
  window.dispatchEvent(new CustomEvent('knk-cart-arrival', { detail: { increment: 1 } }));
  const x = end.left + end.width / 2 - size / 2 - (start.left + (start.width - size) / 2);
  const y = end.top + end.height / 2 - size / 2 - (start.top + (start.height - size) / 2);
  const animation = clone.animate(
    [
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      {
        transform: `translate(${x * 0.45}px,${y * 0.35 - 70}px) scale(.72) rotate(-8deg)`,
        opacity: 0.95,
        offset: 0.55,
      },
      { transform: `translate(${x}px,${y}px) scale(.18) rotate(8deg)`, opacity: 0.35 },
    ],
    { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
  );
  animation.finished
    .then(() => {
      clone.remove();
    })
    .catch(() => clone.remove());
}
