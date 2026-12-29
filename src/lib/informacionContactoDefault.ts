export interface InformacionContactoData {
  sedeTitulo: string;
  sedeTexto: string;
  telefonoTitulo: string;
  telefonoTexto: string;
  emailTitulo: string;
  emailTexto: string;
  horarioTitulo: string;
  horarioTexto: string;
}

export const INFORMACION_CONTACTO_DEFAULT = {
  id: "singleton",
  sedeTitulo: "Sede Central",
  sedeTexto: "Av. Rivadavia 123, Ciudad de La Rioja, Argentina.",
  telefonoTitulo: "Atención Telefónica",
  telefonoTexto: "0800-444-COOP (2667) | Lunes a Viernes de 8:00 a 20:00hs.",
  emailTitulo: "Consultas Digitales",
  emailTexto: "soporte@coopriojana.com.ar | contacto@coopriojana.com.ar",
  horarioTitulo: "Horario Presencial",
  horarioTexto: "Lunes a Viernes: 08:30 - 16:30hs | Sábados: 09:00 - 13:00hs.",
};
