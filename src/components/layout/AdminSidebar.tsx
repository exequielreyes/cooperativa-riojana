"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Newspaper,
  GraduationCap,
  BookOpen,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface Contadores {
  socios: number;
  pagos: number;
  talleres: number;
}

export function AdminSidebar({
  contadores,
  currentArea = "SEPELIO",
}: {
  contadores: Contadores;
  currentArea?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("admin-sidebar-collapsed");
    if (stored === "true") {
      setCollapsed(true);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("admin-sidebar-collapsed", String(collapsed));
    }
  }, [collapsed, mounted]);

  const links = [
    { href: "/admin", label: "Métricas", icon: LayoutDashboard, badge: 0 },
    { href: "/admin/socios", label: "Socios", icon: Users, badge: contadores.socios },
    { href: "/admin/pagos", label: "Pagos", icon: CreditCard, badge: contadores.pagos },
    { href: "/admin/talleres", label: "Talleres", icon: GraduationCap, badge: contadores.talleres },
    { href: "/admin/contenidos", label: "Contenidos", icon: Newspaper, badge: 0 },
    { href: "/admin/secciones", label: "Secciones", icon: BookOpen, badge: 0 },
    { href: "/admin/configuracion", label: "Configuración", icon: Settings, badge: 0 },
  ];

  function handleAreaChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newArea = e.target.value;
    document.cookie = `coop_area=${newArea}; path=/; max-age=31536000`;
    router.refresh();
  }

  return (
    <aside
      className={`relative flex flex-col justify-between border-r border-surface-border bg-white transition-all duration-300 ease-in-out shrink-0 select-none ${
        collapsed ? "w-16 px-2 py-5" : "w-60 px-4 py-6"
      }`}
    >
      <div>
        {/* Cabecera / Toggle */}
        {collapsed ? (
          <div className="mb-6 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-surface-muted hover:text-primary"
              title="Abrir barra lateral"
              aria-label="Abrir barra lateral"
            >
              <PanelLeftOpen size={20} />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary transition hover:bg-primary/20"
              title={`Área Activa: ${currentArea} (Clic para abrir barra)`}
            >
              {currentArea === "SEPELIO" ? "SEP" : "CON"}
            </button>
          </div>
        ) : (
          <div className="mb-6 flex items-start justify-between gap-1 px-1">
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                Administración
              </div>
              <div className="mt-2 text-[11px] font-normal normal-case text-gray-500">
                Área Activa:{" "}
                <select
                  value={currentArea}
                  onChange={handleAreaChange}
                  className="ml-1 bg-gray-50 border border-gray-200 rounded p-1 outline-none text-primary font-semibold cursor-pointer"
                >
                  <option value="SEPELIO">SEPELIO</option>
                  <option value="CONSUMO">CONSUMO</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-surface-muted hover:text-primary shrink-0"
              title="Cerrar barra lateral"
              aria-label="Cerrar barra lateral"
            >
              <PanelLeftClose size={18} />
            </button>
          </div>
        )}

        {/* Lista de Enlaces */}
        <nav className="space-y-1">
          {links.map((link) => {
            const activo =
              link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                title={collapsed ? link.label : undefined}
                className={`group relative flex items-center rounded-lg text-sm transition-colors ${
                  collapsed
                    ? "h-10 w-full justify-center px-0 text-center"
                    : "justify-between px-3 py-2"
                } ${
                  activo
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-gray-600 hover:bg-surface-muted hover:text-primary"
                }`}
              >
                <span className={`flex items-center ${collapsed ? "justify-center" : "gap-2.5"}`}>
                  <link.icon size={18} className="shrink-0" />
                  {!collapsed && <span className="truncate">{link.label}</span>}
                </span>

                {link.badge > 0 &&
                  (collapsed ? (
                    <span
                      className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-status-danger px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white"
                      title={`${link.badge} pendientes`}
                    >
                      {link.badge}
                    </span>
                  ) : (
                    <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-status-danger px-1 text-[11px] font-medium text-white">
                      {link.badge}
                    </span>
                  ))}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Cerrar Sesión */}
      <div className="flex flex-col gap-2 pt-4 border-t border-surface-border/50">
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/login" })}
          title={collapsed ? "Cerrar Sesión" : undefined}
          className={`flex items-center text-sm text-gray-500 hover:text-status-danger rounded-lg transition-colors ${
            collapsed
              ? "h-10 w-full justify-center px-0 hover:bg-red-50"
              : "gap-2 px-3 py-2 text-left"
          }`}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Cerrar Sesión</span>}
        </button>
      </div>
    </aside>
  );
}
