import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import {
  guardarInformacionContacto,
  obtenerInformacionContacto,
} from "@/lib/informacionContacto";

function esEditor(rol?: string) {
  return rol === "SUPER_ADMIN" || rol === "EDITOR_CONTENIDOS";
}

const infoContactoSchema = z.object({
  sedeTitulo: z.string().trim().min(1, "El título de sede es requerido"),
  sedeTexto: z.string().trim().min(1, "La información de sede es requerida"),
  telefonoTitulo: z.string().trim().min(1, "El título de teléfono es requerido"),
  telefonoTexto: z.string().trim().min(1, "La información telefónica es requerida"),
  emailTitulo: z.string().trim().min(1, "El título de consultas digitales es requerido"),
  emailTexto: z.string().trim().min(1, "La información de consultas digitales es requerida"),
  horarioTitulo: z.string().trim().min(1, "El título de horario es requerido"),
  horarioTexto: z.string().trim().min(1, "La información de horario es requerida"),
});

export async function GET() {
  const info = await obtenerInformacionContacto();
  return NextResponse.json(info);
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!esEditor(session?.user.rol)) {
      return NextResponse.json({ error: "No autorizado" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = infoContactoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Completá todos los campos de información de contacto." },
        { status: 400 }
      );
    }

    const info = await guardarInformacionContacto(parsed.data);

    revalidatePath("/contacto");
    revalidatePath("/admin/secciones/contacto");

    return NextResponse.json(info);
  } catch (error) {
    console.error("Error al actualizar información de contacto:", error);
    return NextResponse.json(
      { error: "Ocurrió un error al guardar la información de contacto." },
      { status: 500 }
    );
  }
}
