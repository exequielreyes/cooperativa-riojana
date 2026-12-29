import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { GestorFaqs } from "@/components/admin/GestorFaqs";
import { EditarInfoContactoForm } from "@/components/admin/EditarInfoContactoForm";
import { INFORMACION_CONTACTO_DEFAULT } from "@/lib/informacionContactoDefault";

export const dynamic = "force-dynamic";

export default async function ContactoAdminPage() {
  const [faqs, infoContacto] = await Promise.all([
    prisma.preguntaFrecuente.findMany({ orderBy: { orden: "asc" } }),
    prisma.informacionContacto.upsert({
      where: { id: "singleton" },
      update: {},
      create: INFORMACION_CONTACTO_DEFAULT,
    }),
  ]);

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <div>
        <Link
          href="/admin/secciones"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-dark"
        >
          <ArrowLeft size={14} />
          Volver a Secciones
        </Link>
        <h1 className="mb-1 text-2xl font-semibold text-primary-dark">Preguntas Frecuentes</h1>
        <p className="mb-6 text-sm text-gray-500">
          Se muestran en ese orden en la página pública de Contacto.
        </p>
        <GestorFaqs faqsIniciales={faqs} />
      </div>

      <EditarInfoContactoForm
        infoInicial={{
          sedeTitulo: infoContacto.sedeTitulo,
          sedeTexto: infoContacto.sedeTexto,
          telefonoTitulo: infoContacto.telefonoTitulo,
          telefonoTexto: infoContacto.telefonoTexto,
          emailTitulo: infoContacto.emailTitulo,
          emailTexto: infoContacto.emailTexto,
          horarioTitulo: infoContacto.horarioTitulo,
          horarioTexto: infoContacto.horarioTexto,
        }}
      />
    </div>
  );
}
