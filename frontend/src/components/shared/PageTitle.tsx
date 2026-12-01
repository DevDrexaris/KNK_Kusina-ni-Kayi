import { type ReactNode } from 'react';

export function PageTitle({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children: ReactNode;
}) {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">KUSINA NI KAYI</span>
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
      </header>
      {children}
    </div>
  );
}
