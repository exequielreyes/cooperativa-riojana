import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = await prisma.configuracionCooperativa.findUnique({
    where: { id: "singleton" },
  });
  return NextResponse.json({ montoCapitalActual: Number(config?.montoCapitalActual ?? 50000) });
}