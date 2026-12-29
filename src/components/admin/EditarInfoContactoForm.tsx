"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquareText,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type { InformacionContactoData } from "@/lib/informacionContactoDefault";

export function EditarInfoContactoForm({
  infoInicial,
}: {
  infoInicial: InformacionContactoData;
}) {
  const router = useRouter();
  const [form, setForm] = useState<InformacionContactoData>(infoInicial);
  const [guardando, setGuardando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);
  const [mensajeError, setMensajeError] = useState<string | null>(null);

  useEffect(() => {
    if (!mensajeExito) return;
    const timer = setTimeout(() => setMensajeExito(null), 5000);
    return () => clearTimeout(timer);
  }, [mensajeExito]);

  function actualizarCampo(campo: keyof InformacionContactoData, valor: string) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setGuardando(true);
    setMensajeExito(null);
    setMensajeError(null);

    try {
      const res = await fetch("/api/informacion-contacto", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => null);
      setGuardando(false);

      if (!res.ok) {
        setMensajeError(
          data?.error ?? "No se pudo guardar la información de contacto."
        );
        return;
      }

      setMensajeExito(
        "¡Información de contacto actualizada correctamente!"
      );
      router.refresh();
    } catch {
      setGuardando(false);
      setMensajeError("Error de conexión al guardar la información de contacto.");
    }
  }

  const bloques = [
    {
      key: "sede",
      icon: MapPin,
      etiqueta: "Dirección / Sede",
      campoTitulo: "sedeTitulo" as const,
      campoTexto: "sedeTexto" as const,
      placeholderTitulo: "Ej: Sede Central",
      placeholderTexto: "Ej: Av. Rivadavia 123, Ciudad de La Rioja, Argentina.",
    },
    {
      key: "telefono",
      icon: Phone,
      etiqueta: "Teléfono",
      campoTitulo: "telefonoTitulo" as const,
      campoTexto: "telefonoTexto" as const,
      placeholderTitulo: "Ej: Atención Telefónica",
      placeholderTexto: "Ej: 0800-444-COOP (2667) | Lunes a Viernes de 8:00 a 20:00hs.",
    },
    {
      key: "email",
      icon: Mail,
      etiqueta: "Correo / Canales Digitales",
      campoTitulo: "emailTitulo" as const,
      campoTexto: "emailTexto" as const,
      placeholderTitulo: "Ej: Consultas Digitales",
      placeholderTexto: "Ej: soporte@coopriojana.com.ar | contacto@coopriojana.com.ar",
    },
    {
      key: "horario",
      icon: Clock,
      etiqueta: "Horarios de Atención",
      campoTitulo: "horarioTitulo" as const,
      campoTexto: "horarioTexto" as const,
      placeholderTitulo: "Ej: Horario Presencial",
      placeholderTexto: "Ej: Lunes a Viernes: 08:30 - 16:30hs | Sábados: 09:00 - 13:00hs.",
    },
  ];

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col justify-between gap-3 border-b border-surface-border pb-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <MessageSquareText size={20} className="text-primary" />
            <div>
              <p className="font-medium text-primary-dark">Información de Contacto</p>
              <p className="text-xs text-gray-500">
                Editá cada campo que se muestra en el bloque de información de la página pública de Contacto.
              </p>
            </div>
          </div>
          <button
            type="submit"
            disabled={guardando}
            className="btn-primary shrink-0 self-start sm:self-auto"
          >
            {guardando ? "Guardando..." : "Guardar Cambios"}
          </button>
        </div>

        {mensajeExito && (
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-emerald-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
              <span>{mensajeExito}</span>
            </div>
            <button
              type="button"
              onClick={() => setMensajeExito(null)}
              className="ml-2 font-bold text-emerald-700 hover:text-emerald-900"
            >
              ✕
            </button>
          </div>
        )}

        {mensajeError && (
          <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            <AlertCircle size={16} className="shrink-0 text-red-500" />
            <span>{mensajeError}</span>
          </div>
        )}

        <div className="space-y-4">
          {bloques.map(({ key, icon: Icon, etiqueta, campoTitulo, campoTexto, placeholderTitulo, placeholderTexto }) => (
            <div
              key={key}
              className="rounded-xl border border-surface-border bg-surface-muted/30 p-4"
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-primary-dark">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-surface-border bg-white text-primary">
                  <Icon size={15} />
                </span>
                <span>{etiqueta}</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Título
                  </label>
                  <input
                    className="input bg-white"
                    value={form[campoTitulo]}
                    onChange={(e) => actualizarCampo(campoTitulo, e.target.value)}
                    placeholder={placeholderTitulo}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Información / Detalle
                  </label>
                  <textarea
                    className="input min-h-[42px] resize-y bg-white"
                    rows={2}
                    value={form[campoTexto]}
                    onChange={(e) => actualizarCampo(campoTexto, e.target.value)}
                    placeholder={placeholderTexto}
                    required
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}
