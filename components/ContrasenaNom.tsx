/**
 * Contraseña Oficial NOM conforme a la NOM-106-SCFI-2017, Apéndice A, figura A.2.
 * Trazo en unidades "x" de la norma (viewBox = 12.5x por 10.5x, 1x = 10):
 * plecas de 0.75x, separación de 1x, letras de 7x de alto.
 * Color: negro, gris o blanco (A.1). No cambiar proporciones ni tipografía.
 * Dejar al menos 1x libre alrededor (área de protección).
 */
export function ContrasenaNom({ className = "", color = "#000000" }: { className?: string; color?: string }) {
  return (
    <svg
      role="img"
      aria-label="Contraseña oficial NOM"
      viewBox="0 0 125 105"
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Plecas */}
      <rect x="0" y="0" width="125" height="7.5" />
      <rect x="0" y="97.5" width="125" height="7.5" />
      {/* N */}
      <path d="M0 17.5H10L20 52.5V17.5H30V87.5H20L10 52.5V87.5H0Z" />
      {/* O */}
      <path
        fillRule="evenodd"
        d="M55 17.5A15 15 0 0 1 70 32.5V72.5A15 15 0 0 1 40 72.5V32.5A15 15 0 0 1 55 17.5ZM55 27.5A5 5 0 0 0 50 32.5V72.5A5 5 0 0 0 60 72.5V32.5A5 5 0 0 0 55 27.5Z"
      />
      {/* M */}
      <path d="M80 17.5H90L102.5 54.17L115 17.5H125V87.5H115V50.83L107.61 72.5H97.39L90 50.83V87.5H80Z" />
    </svg>
  );
}
