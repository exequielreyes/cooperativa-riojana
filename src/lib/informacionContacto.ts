import { prisma } from "@/lib/db";
import {
  INFORMACION_CONTACTO_DEFAULT,
  type InformacionContactoData,
} from "@/lib/informacionContactoDefault";

async function asegurarTablaInformacionContacto() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS \`informacion_contacto\` (
      \`id\` VARCHAR(191) NOT NULL DEFAULT 'singleton',
      \`sedeTitulo\` VARCHAR(191) NOT NULL DEFAULT 'Sede Central',
      \`sedeTexto\` TEXT NOT NULL,
      \`telefonoTitulo\` VARCHAR(191) NOT NULL DEFAULT 'Atención Telefónica',
      \`telefonoTexto\` TEXT NOT NULL,
      \`emailTitulo\` VARCHAR(191) NOT NULL DEFAULT 'Consultas Digitales',
      \`emailTexto\` TEXT NOT NULL,
      \`horarioTitulo\` VARCHAR(191) NOT NULL DEFAULT 'Horario Presencial',
      \`horarioTexto\` TEXT NOT NULL,
      \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      PRIMARY KEY (\`id\`)
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
  `);
}

export async function obtenerInformacionContacto(): Promise<InformacionContactoData> {
  try {
    return await prisma.informacionContacto.upsert({
      where: { id: "singleton" },
      update: {},
      create: INFORMACION_CONTACTO_DEFAULT,
    });
  } catch (error) {
    try {
      await asegurarTablaInformacionContacto();
      return await prisma.informacionContacto.upsert({
        where: { id: "singleton" },
        update: {},
        create: INFORMACION_CONTACTO_DEFAULT,
      });
    } catch (retryError) {
      console.error(
        "No se pudo leer/crear la tabla informacion_contacto, usando valores por defecto:",
        retryError ?? error
      );
      return INFORMACION_CONTACTO_DEFAULT;
    }
  }
}

export async function guardarInformacionContacto(
  data: InformacionContactoData
): Promise<InformacionContactoData> {
  try {
    return await prisma.informacionContacto.upsert({
      where: { id: "singleton" },
      update: data,
      create: { id: "singleton", ...data },
    });
  } catch {
    await asegurarTablaInformacionContacto();
    return await prisma.informacionContacto.upsert({
      where: { id: "singleton" },
      update: data,
      create: { id: "singleton", ...data },
    });
  }
}
