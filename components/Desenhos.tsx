import type { ReactNode } from "react";

/** Ilustrações em traço. Seguem a cor do texto, então acompanham o tema. */
function Desenho({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const luz = "fill-current stroke-none";

export const Navegador = () => (
  <Desenho>
    <rect x="6" y="10" width="52" height="40" rx="5" />
    <path d="M6 21h52" />
    <circle cx="12" cy="15.5" r="1.6" className={luz} />
    <circle cx="18" cy="15.5" r="1.6" className={luz} />
    <circle cx="24" cy="15.5" r="1.6" className={luz} />
    <path d="M14 30h24M14 37h36M14 43h18" />
    <path d="M26 56h12M32 50v6" />
  </Desenho>
);

export const Servidor = () => (
  <Desenho>
    {[8, 26, 44].map((y) => (
      <g key={y}>
        <rect x="12" y={y} width="40" height="13" rx="3" />
        <circle cx="19" cy={y + 6.5} r="2" className={luz} />
        <circle cx="26" cy={y + 6.5} r="2" className={luz} />
        <path d={`M34 ${y + 6.5}h11`} />
      </g>
    ))}
  </Desenho>
);

export const Dns = () => (
  <Desenho>
    <rect x="14" y="7" width="38" height="50" rx="5" />
    <path d="M14 17H9M14 29H9M14 41H9M14 53H9" />
    <circle cx="33" cy="25" r="10" />
    <path d="M23 25h20M33 15c-6 6-6 14 0 20M33 15c6 6 6 14 0 20" />
    <path d="M23 43h20M26 50h14" />
  </Desenho>
);

export const Banco = () => (
  <Desenho>
    <ellipse cx="32" cy="14" rx="20" ry="7" />
    <path d="M12 14v36c0 3.9 9 7 20 7s20-3.1 20-7V14" />
    <path d="M12 26c0 3.9 9 7 20 7s20-3.1 20-7M12 38c0 3.9 9 7 20 7s20-3.1 20-7" />
  </Desenho>
);

export const Engrenagem = () => (
  <Desenho>
    <circle cx="32" cy="32" r="16" />
    <circle cx="32" cy="32" r="6" />
    <path d="M32 6v10M32 48v10M6 32h10M48 32h10M14 14l7 7M43 43l7 7M50 14l-7 7M21 43l-7 7" />
  </Desenho>
);

export const Regras = () => (
  <Desenho>
    <path d="M32 6l22 8v16c0 14-9 23-22 28C19 53 10 44 10 30V14z" />
    <path d="M22 32l7 7 13-14" />
  </Desenho>
);
