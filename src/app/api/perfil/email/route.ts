import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";

const cambiarEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Ingresá un correo electrónico válido."),
  passwordActual: z.string().min(1, "Para cambiar el correo electrónico ingresá tu contraseña actual."),
});

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user.id) {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  if (session.user.rol !== "SUPER_ADMIN" && session.user.rol !== "EDITOR_CONTENIDOS") {
    return NextResponse.json({ error: "No autorizado" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = cambiarEmailSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      { error: fieldErrors.email?.[0] ?? fieldErrors.passwordActual?.[0] ?? "Datos inválidos." },
      { status: 400 }
    );
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id: session.user.id },
    include: { socio: { select: { id: true } } },
  });
  if (!usuario) {
    return NextResponse.json({ error: "Usuario no encontrado." }, { status: 404 });
  }

  const nuevoEmail = parsed.data.email;
  if (nuevoEmail === usuario.email.toLowerCase()) {
    return NextResponse.json({ ok: true, email: usuario.email });
  }

  const passwordValida = await bcrypt.compare(parsed.data.passwordActual, usuario.passwordHash);
  if (!passwordValida) {
    return NextResponse.json({ error: "La contraseña actual es incorrecta." }, { status: 400 });
  }

  const emailEnUsoUsuario = await prisma.usuario.findFirst({
    where: {
      email: nuevoEmail,
      id: { not: usuario.id },
    },
    select: { id: true },
  });
  if (emailEnUsoUsuario) {
    return NextResponse.json(
      { error: "Ese correo electrónico ya está en uso por otra cuenta." },
      { status: 400 }
    );
  }

  const emailEnUsoSocio = await prisma.socio.findFirst({
    where: {
      email: nuevoEmail,
      usuarioId: { not: usuario.id },
    },
    select: { id: true },
  });
  if (emailEnUsoSocio) {
    return NextResponse.json(
      { error: "Ese correo electrónico ya está registrado en otro socio." },
      { status: 400 }
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.usuario.update({
      where: { id: usuario.id },
      data: { email: nuevoEmail },
    });

    if (usuario.socio) {
      await tx.socio.update({
        where: { id: usuario.socio.id },
        data: { email: nuevoEmail },
      });
    }

    await tx.passwordResetToken.updateMany({
      where: { usuarioId: usuario.id, usedAt: null },
      data: { usedAt: new Date() },
    });
  });

  return NextResponse.json({ ok: true, email: nuevoEmail });
}
