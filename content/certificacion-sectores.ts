/**
 * Sectores de certificación y sus normas.
 * Fuente: documento "Comentarios de la página WEB" enviado por GS (nov 2026), tabla NORMAS.
 * PENDIENTE_GS: Metal mecánica llegó con las mismas normas que Instrumentos de medición; confirmar.
 * PENDIENTE_GS: CONAGUA se publica sin claves de norma por indicación de GS.
 */
export type SectorCertificacion = {
  nombre: string;
  normas: string[];
  /** Línea de apoyo cuando no se listan claves de norma. */
  nota?: string;
  /** Página de etiquetado del mismo sector, si existe. */
  href?: string;
};

export const SECTORES_CERTIFICACION: SectorCertificacion[] = [
  {
    nombre: "Eficiencia energética",
    normas: [
      "NOM-032-ENER",
      "NOM-028-ENER",
      "NOM-029-ENER",
      "NOM-030-ENER",
      "NOM-031-ENER",
      "NOM-004-ENER",
      "NOM-016-ENER",
      "NOM-014-ENER",
    ],
    href: "/sectores/eficiencia-energetica",
  },
  {
    nombre: "Electrónica y eléctrica",
    normas: [
      "NOM-001-SCFI",
      "NOM-016-SCFI",
      "NOM-019-SCFI",
      "NOM-003-SCFI",
      "NOM-054-SCFI",
      "NOM-058-SCFI",
      "NOM-064-SCFI",
    ],
    href: "/sectores/electronica-electrica",
  },
  {
    nombre: "Telecomunicaciones",
    normas: [
      "NOM-208-SCFI",
      "NOM-220-SCFI",
      "NOM-221-SCFI",
      "NOM-196-SCFI",
      "NOM-221/2-SCFI",
      "NOM-218-SCFI",
      "IFT-012",
      "Dictamen técnico (perito)",
      "Homologación tipo A",
      "Homologación tipo B",
      "Homologación tipo C",
    ],
  },
  {
    nombre: "Instrumentos de medición",
    normas: ["NOM-013-SCFI", "NOM-045-SCFI"],
  },
  {
    nombre: "Metal mecánica",
    normas: ["NOM-013-SCFI", "NOM-045-SCFI"],
  },
  {
    nombre: "CONAGUA",
    normas: [],
    nota: "Certificación de productos bajo normas NOM-CONAGUA. Pregúntanos por la que aplica a tu producto.",
  },
];
