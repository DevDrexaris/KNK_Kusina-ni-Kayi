export function AuthenticatedLoadingScreen() {
  return (
    <div
      className="app-loading-screen authenticated-loading-screen"
      role="status"
      aria-live="polite"
      aria-label="Loading your KnK account"
    >
      <DashboardDecorations />
      <img
        className="app-loading-logo"
        src="/assets/KnK_Vector_Logo.svg"
        alt="Kusina ni Kayi logo"
      />
      <span className="app-loading-indicator" aria-hidden="true" />
    </div>
  );
}

export function LoginLoadingScreen() {
  return (
    <div
      className="login-loading-overlay"
      role="status"
      aria-live="polite"
      aria-label="Signing in to Kusina ni Kayi"
    >
      <img src="/assets/KnK_Vector_Logo.svg" alt="Kusina ni Kayi logo" />
      <span aria-hidden="true" />
    </div>
  );
}

export function LoginDecorations() {
  const icons = [
    ['chef', 5, 12, 42],
    ['clock', 25, 8, 36],
    ['carrot', 43, 15, 44],
    ['truck', 82, 11, 54],
    ['package', 94, 29, 38],
    ['pin', 86, 48, 38],
    ['pepper', 93, 69, 44],
    ['route', 74, 88, 50],
    ['fork', 56, 92, 42],
    ['vegetables', 33, 86, 48],
    ['carrot', 6, 78, 40],
    ['truck', 2, 49, 48],
    ['speed', 16, 35, 52],
    ['package', 28, 64, 40],
    ['pin', 68, 24, 34],
    ['pepper', 49, 5, 36],
    ['clock', 89, 89, 42],
    ['vegetables', 14, 94, 34],
  ] as const;
  return (
    <div className="login-decorations" aria-hidden="true">
      <svg className="login-icon-defs" xmlns="http://www.w3.org/2000/svg">
        <symbol id="knk-login-chef" viewBox="0 0 48 48">
          <path d="M12 25a8 8 0 0 1 1-15 9 9 0 0 1 17-1 8 8 0 0 1 6 14v14H12z" />
          <path d="M12 30h24M18 37v4h12v-4" />
        </symbol>
        <symbol id="knk-login-fork" viewBox="0 0 48 48">
          <path d="M14 5v11m5-11v11m5-11v11a7 7 0 0 1-7 7v20M35 5c-5 5-6 13-6 19h6v19M35 24V5" />
        </symbol>
        <symbol id="knk-login-clock" viewBox="0 0 48 48">
          <circle cx="24" cy="25" r="16" />
          <path d="M24 15v11l8 5M19 5h10M24 5v4" />
        </symbol>
        <symbol id="knk-login-carrot" viewBox="0 0 48 48">
          <path d="M13 18c5-7 16-8 22-2-2 12-10 21-23 23-3-7-2-15 1-21Z" />
          <path d="m13 39-4 5m9-14 3 3m2-10 3 3M21 16c-1-5 0-9 4-12m2 12c2-5 5-7 9-7" />
        </symbol>
        <symbol id="knk-login-pepper" viewBox="0 0 48 48">
          <path d="M23 13c-1-5 1-8 6-10m-3 10c10-4 17 2 15 11-2 10-10 18-21 18-9 0-15-6-14-14 1-7 7-11 17-15Z" />
          <path d="M14 21c-3 7-2 14 2 19m9-27c-2 8-1 17 2 27" />
        </symbol>
        <symbol id="knk-login-vegetables" viewBox="0 0 48 48">
          <path d="M9 35c1-10 8-17 18-18 2 10-5 19-16 21zm14-13c4-8 12-11 20-8 0 9-7 15-17 15M18 17c-2-6 0-10 4-13m4 12c1-6 5-9 10-10" />
        </symbol>
        <symbol id="knk-login-truck" viewBox="0 0 48 48">
          <path d="M4 13h24v22H4zM28 21h9l7 8v6H28z" />
          <circle cx="14" cy="37" r="4" />
          <circle cx="36" cy="37" r="4" />
          <path d="M33 21v8h11" />
        </symbol>
        <symbol id="knk-login-package" viewBox="0 0 48 48">
          <path d="m6 15 18-9 18 9v20l-18 9-18-9zM6 15l18 10 18-10M24 25v19M16 10l18 10" />
        </symbol>
        <symbol id="knk-login-pin" viewBox="0 0 48 48">
          <path d="M39 20c0 11-15 25-15 25S9 31 9 20a15 15 0 1 1 30 0Z" />
          <circle cx="24" cy="20" r="5" />
        </symbol>
        <symbol id="knk-login-route" viewBox="0 0 48 48">
          <circle cx="10" cy="35" r="4" />
          <circle cx="38" cy="11" r="4" />
          <path d="M14 35h8a7 7 0 0 0 7-7v-4a7 7 0 0 1 7-7h2M31 11h3m-4-4 4 4-4 4" />
        </symbol>
        <symbol id="knk-login-speed" viewBox="0 0 48 48">
          <path d="M5 15h21M2 24h18M8 33h18m2 5 14-14-14-14" />
        </symbol>
      </svg>
      {icons.map(([kind, left, top, size], index) => (
        <span
          className={`login-decor-icon login-icon-${kind}`}
          key={`${kind}-${index}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${Math.round(size * 1.5)}px`,
            height: `${Math.round(size * 1.5)}px`,
          }}
        >
          <svg viewBox="0 0 48 48" focusable="false">
            <use href={`#knk-login-${kind === 'fork' ? 'fork' : kind}`} />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function DashboardDecorations() {
  const icons = [
    ['apple', 28, 7, 48],
    ['orange', 91, 13, 44],
    ['banana', 97, 39, 58],
    ['strawberry', 30, 88, 44],
    ['grapes', 96, 78, 50],
    ['carrot', 27, 53, 48],
    ['tomato', 86, 94, 46],
    ['broccoli', 39, 4, 50],
    ['pepper', 77, 7, 42],
    ['leafy', 98, 57, 54],
    ['orange', 34, 97, 42],
    ['apple', 72, 91, 40],
  ] as const;
  return (
    <div className="dashboard-decorations" aria-hidden="true">
      <svg className="dashboard-icon-defs" xmlns="http://www.w3.org/2000/svg">
        <symbol id="knk-dashboard-apple" viewBox="0 0 48 48">
          <path
            d="M24 15c-8-7-17-1-17 10 0 11 7 19 15 19 3 0 4-2 7-2s4 2 7 2c8 0 15-9 15-19 0-10-9-17-17-11-3 2-6 2-10 1Z"
            transform="translate(-2 -2) scale(.96)"
          />
          <path d="M24 15c-1-7 2-11 8-13m-4 9c4-5 8-5 13-4-1 6-5 9-11 9" />
        </symbol>
        <symbol id="knk-dashboard-orange" viewBox="0 0 48 48">
          <circle cx="24" cy="25" r="18" />
          <path d="M24 7v4m-13 1 3 3m20-3-3 3M6 25h5m26 0h5M11 38l4-4m22 4-4-4m-9-23c2-5 6-7 11-7-1 5-4 8-10 9" />
        </symbol>
        <symbol id="knk-dashboard-banana" viewBox="0 0 48 48">
          <path d="M7 11c3 17 14 27 31 29 3 0 5-2 6-5C27 34 16 24 11 7 9 7 7 8 7 11Z" />
          <path d="m7 11 4-4m27 33 4-5" />
        </symbol>
        <symbol id="knk-dashboard-strawberry" viewBox="0 0 48 48">
          <path d="M8 16c7-7 25-7 32 0-1 12-8 22-16 28C16 38 9 28 8 16Z" />
          <path d="M19 11c0-5 3-8 5-10 2 3 5 5 5 10m-15 1c-4-3-7-3-10-2 2 4 5 5 9 5m21-3c4-3 7-3 10-2-2 4-5 5-9 5M17 20l1 2m9 0 1 2m-7 5 1 2m8 2 1 2" />
        </symbol>
        <symbol id="knk-dashboard-grapes" viewBox="0 0 48 48">
          <path d="M24 8c0-4 3-6 7-6m-7 6c5-1 9 1 11 5" />
          <circle cx="18" cy="16" r="6" />
          <circle cx="30" cy="16" r="6" />
          <circle cx="12" cy="27" r="6" />
          <circle cx="24" cy="27" r="6" />
          <circle cx="36" cy="27" r="6" />
          <circle cx="18" cy="38" r="6" />
          <circle cx="30" cy="38" r="6" />
        </symbol>
        <symbol id="knk-dashboard-carrot" viewBox="0 0 48 48">
          <path d="M12 17c6-7 17-8 23-2-2 12-10 21-23 23-4-7-3-15 0-21Z" />
          <path d="m12 38-4 6m11-14 3 3m2-10 3 3M20 15c-1-5 0-9 4-12m3 12c2-5 5-7 9-7" />
        </symbol>
        <symbol id="knk-dashboard-tomato" viewBox="0 0 48 48">
          <path d="M24 12c-10-7-21 1-19 13 1 10 9 19 19 19s18-9 19-19c2-12-9-20-19-13Z" />
          <path d="m24 13-4-8 7 5 7-6-2 9 9 1-8 5m-9-6-8 5-9-3" />
        </symbol>
        <symbol id="knk-dashboard-broccoli" viewBox="0 0 48 48">
          <path d="M15 27c-7 0-11-5-9-11 1-4 5-6 9-5 1-6 7-9 12-6 3 1 5 4 5 7 6-2 12 2 12 8 0 4-3 7-7 8l-3 13H16l-1-14Z" />
          <path d="M19 41h12m-9-13v8m8-10-2 10" />
        </symbol>
        <symbol id="knk-dashboard-pepper" viewBox="0 0 48 48">
          <path d="M22 13c-1-5 1-8 6-10m-3 10c10-4 17 2 15 11-2 10-10 18-21 18-9 0-15-6-14-14 1-7 7-11 17-15Z" />
          <path d="M13 21c-3 7-2 14 2 19m9-27c-2 8-1 17 2 27" />
        </symbol>
        <symbol id="knk-dashboard-leafy" viewBox="0 0 48 48">
          <path d="M42 6C20 6 8 14 7 29c0 8 6 13 13 12C35 39 42 25 42 6Z" />
          <path d="M8 42c8-11 16-19 29-31M18 29l-1-9m9 2 7-1" />
        </symbol>
      </svg>
      {icons.map(([kind, left, top, size], index) => (
        <span
          className={`dashboard-decor-icon dashboard-icon-${kind}`}
          key={`${kind}-${index}`}
          style={{ left: `${left}%`, top: `${top}%`, width: `${size}px`, height: `${size}px` }}
        >
          <svg viewBox="0 0 48 48" focusable="false">
            <use href={`#knk-dashboard-${kind}`} />
          </svg>
        </span>
      ))}
    </div>
  );
}
