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

export const Teclado = () => (
  <Desenho>
    <rect x="5" y="17" width="54" height="30" rx="5" />
    <path d="M13 26h2M21 26h2M29 26h2M37 26h2M45 26h6M13 33h6M25 33h2M33 33h2M41 33h2M49 33h2M20 40h24" />
  </Desenho>
);

export const Chip = () => (
  <Desenho>
    <rect x="15" y="15" width="34" height="34" rx="5" />
    <rect x="25" y="25" width="14" height="14" rx="2" />
    <path d="M23 15V7M32 15V7M41 15V7M23 57v-8M32 57v-8M41 57v-8M15 23H7M15 32H7M15 41H7M57 23h-8M57 32h-8M57 41h-8" />
  </Desenho>
);

export const Memoria = () => (
  <Desenho>
    <rect x="5" y="19" width="54" height="22" rx="3" />
    <rect x="12" y="25" width="9" height="10" rx="1" />
    <rect x="27.5" y="25" width="9" height="10" rx="1" />
    <rect x="43" y="25" width="9" height="10" rx="1" />
    <path d="M12 41v6M20 41v6M28 41v6M36 41v6M44 41v6M52 41v6" />
  </Desenho>
);

export const Codigo = () => (
  <Desenho>
    <rect x="6" y="10" width="52" height="44" rx="5" />
    <path d="M22 24l-9 8 9 8M42 24l9 8-9 8M36 21l-8 22" />
  </Desenho>
);

export const Calculadora = () => (
  <Desenho>
    <rect x="13" y="6" width="38" height="52" rx="5" />
    <rect x="20" y="13" width="24" height="10" rx="2" />
    <path d="M22 32h2M31 32h2M40 32h2M22 41h2M31 41h2M40 41h2M22 50h2M31 50h11" />
  </Desenho>
);

export const Janelas = () => (
  <Desenho>
    <path d="M20 20v-6a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4h-8" />
    <rect x="6" y="20" width="40" height="34" rx="4" />
    <path d="M6 29h40M14 38h16M14 45h22" />
  </Desenho>
);

export const Roteador = () => (
  <Desenho>
    <rect x="7" y="36" width="50" height="18" rx="4" />
    <path d="M17 36V20M47 36V20M34 45h14" />
    <circle cx="16" cy="45" r="2" className={luz} />
    <circle cx="24" cy="45" r="2" className={luz} />
    <path d="M25 19a10 10 0 0 1 14 0M20 12a18 18 0 0 1 24 0" />
  </Desenho>
);

export const Pessoa = () => (
  <Desenho>
    <circle cx="32" cy="20" r="11" />
    <path d="M10 56c0-12 9-19 22-19s22 7 22 19" />
  </Desenho>
);

export const Cadeado = () => (
  <Desenho>
    <rect x="13" y="28" width="38" height="28" rx="5" />
    <path d="M21 28v-8a11 11 0 0 1 22 0v8M32 40v6" />
    <circle cx="32" cy="39" r="2.5" className={luz} />
  </Desenho>
);

export const Muro = () => (
  <Desenho>
    <rect x="7" y="12" width="50" height="40" rx="3" />
    <path d="M7 25.3h50M7 38.6h50M24 12v13.3M42 12v13.3M15 25.3v13.3M33 25.3v13.3M49 25.3v13.3M24 38.6V52M42 38.6V52" />
  </Desenho>
);

export const Documento = () => (
  <Desenho>
    <path d="M38 6H18a5 5 0 0 0-5 5v42a5 5 0 0 0 5 5h28a5 5 0 0 0 5-5V19zM38 6v13h13" />
    <path d="M22 30h20M22 38h20M22 46h12" />
  </Desenho>
);

export const Caixa = () => (
  <Desenho>
    <path d="M32 6l24 12v28L32 58 8 46V18z" />
    <path d="M8 18l24 12 24-12M32 30v28M20 12l24 12" />
  </Desenho>
);

export const Nuvem = () => (
  <Desenho>
    <path d="M18 50a12 12 0 0 1-1-24 16 16 0 0 1 31-2 13 13 0 0 1-1 26z" />
    <path d="M25 38h14M25 44h8" />
  </Desenho>
);
