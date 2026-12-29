import { MapPin, Phone, Mail, Clock, MessageSquareText } from "lucide-react";
import { prisma } from "@/lib/db";
import { INFORMACION_CONTACTO_DEFAULT } from "@/lib/informacionContactoDefault";

export async function ContactInfo() {
  const info = await prisma.informacionContacto.upsert({
    where: { id: "singleton" },
    update: {},
    create: INFORMACION_CONTACTO_DEFAULT,
  });

  const items = [
    {
      key: "sede",
      icon: MapPin,
      titulo: info.sedeTitulo,
      lineas: info.sedeTexto.split("\n").filter((l) => l.trim().length > 0),
    },
    {
      key: "telefono",
      icon: Phone,
      titulo: info.telefonoTitulo,
      lineas: info.telefonoTexto.split("\n").filter((l) => l.trim().length > 0),
    },
    {
      key: "email",
      icon: Mail,
      titulo: info.emailTitulo,
      lineas: info.emailTexto.split("\n").filter((l) => l.trim().length > 0),
    },
    {
      key: "horario",
      icon: Clock,
      titulo: info.horarioTitulo,
      lineas: info.horarioTexto.split("\n").filter((l) => l.trim().length > 0),
    },
  ];

  return (
    <div>
      <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-primary-dark">
        <MessageSquareText size={20} className="text-primary" />
        Información de Contacto
      </h2>

      <ul className="space-y-5">
        {items.map(({ key, icon: Icon, titulo, lineas }) => (
          <li key={key} className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-surface-border bg-white text-primary">
              <Icon size={17} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-primary-dark">{titulo}</p>
              {lineas.map((linea, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-gray-500">
                  {linea}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
