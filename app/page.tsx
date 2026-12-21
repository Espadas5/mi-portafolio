"use client";

import { useState } from "react";
import { Terminal, ExternalLink, Code2, Server, Cpu, FileText, Network, ScanBarcode, QrCode, FileSpreadsheet, X, CheckCircle2, FolderGit2 } from "lucide-react";

const PERFIL = {
  nombre: "Daniel Espadas Medel",
  rol: "Full-Stack Developer & TI Automation Engineer",
  ubicacion: "Nezahualcoyotl, Estado de México",
  github: "http://github.com/espadas5",
  email: "danielespadas646@gmail.com",
  resumen: 
  "Desarrollador enfocado en construir herramientas internas de alto impacto, automatización de procesos operativos, escaneo concurrente de redes y sistemas web full-stack"
};

interface Proyecto {
  id: string;
  titulo: string;
  subtitulo: string;
  categoria: "Automatización" | "Redes y Monitoreo" | "Full-Stack";
  descripcion: string;
  impacto: string;
  arqutectura: string[];
  stack: string[];
  captura: string;
  repoUrl: string;
  icono: React.ReactNode;
}

const PROYECTOS: Proyecto[] = [
  {
    id: "responsivas",
    titulo: "Generador de Cartas Responsivas con Firma Táctil",
    subtitulo: "Cero papel: llenado dinámico de plantillas Word, firma HTML5 Canvas y conversión automática a PDF",
    categoria: "Automatización",
    descripcion: "Aplicación web que reemplaza el proceso manual de impresión y escaneo. Permite seleccionar plantillas oficiales (Entrega, Recibo, Entrega Grupal), capturar firmas táctiles desde PC o celular y genera el PDF oficial listo para archivar / imprimir.",
    impacto: "Eliminación del 100% de impresiones de responsivas y respaldo digital centralizado.",
    arqutectura: [
      "Renderizado dinámico de tablas y variables en plantillas .docx mediante docxpl y Jinja2.",
      "Lienzo de firma táctil en HTML5 Canvas con exportación PNG transparente en Base64.",
      "Conversión automatizada a PDF e historial persistente en SQLite.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "docxpl", "HTML5 Canvas", "SQLite"],
    captura: "/capturas/responsivas.png",
    repoUrl: "https://github.com/espadas5/generador-responsivas",
    icono: <FileText className="h-5 w-5 text-emerald-400" />
  },
  {
    id: "croquis",
    titulo: "Croquis Interactivo de Operación & Escáner de Red",
    subtitulo: "Mapa visual de 84 estaciones de trabajo en 7 islas con detección concurrente en tiempo real",
    categoria: "Redes y Monitoreo",
    descripcion: "Plano interactivo que replica la distribución física de 7 islas de operación. Escanea en paralelo múltiples subredes mediante ICMP y verificación de puertos TCP (135, 445, 3389, 80) para detectar equipos activos incluso con Firewall de Windows encendido.",
    impacto: "Visibilidad instantánea de lugares libres, equipos encendidos y latencia en menos de 2 segundos.",
    arqutectura: [
      "Escaneo asíncrono concurrente con asyncio y semáforos en Python.",
      "Detección híbrida (Ping + Sockets TCP) y resolución inversa a Hostnames.",
      "Cuadrícula interactiva en Next.js con auto-refresco y descubridor de IPs libres.",
    ],
    stack: ["Python", "Asyncio", "Sockets", "FastAPI", "Next.js", "Tailwind CSS", "SQLite"],
    captura: "/capturas/croquis.png",
    repoUrl: "https://github.com/espadas5/croquis-interactivo",
    icono: <Network className="h-5 w-5 text-cyan-400" />
  }, 
  {
    id: "inventario",
    titulo: "Inventario TI 'Scan & Go' con Lector Móvil",
    subtitulo: "Control de activos y periféricos mediante cámara móvil como escáner de códigos de barras",
    categoria: "Full-Stack",
    descripcion: "Sistema de inventario en tiempo real diseñado para operar desde el navegador del teléfono o PC. Permite registrar entradas y salidas escanendo códigos de barras/QR y genera reportes ejecutivos en Excel con múltiples pestañas.",
    impacto: "Auditorías de inventario en minutos y trazabilidad completa de movimientos.",
    arqutectura: [
      "Escaneo híbrido con cámara móvil (html5-qrcode) y suporte para lectores USB.",
      "Generación dinámica de reportes .xlsx estilizados con OpenPyXL.",
      "Control de stock mínimo con alertas visuales y bitácora de auditoría.",
    ],
    stack: ["Next.js", "FastAPI", "Python", "OpenPyXL", "SQLite", "Tailwind CSS"],
    captura: "/capturas/inventario.png",
    repoUrl: "https://github.com/espadas5/inventario-ti",
    icono: <ScanBarcode className="h-5 w-5 text-amber-400" />
  },
  {
    id: "checador",
    titulo: "Sistema Checador QR Dinámico",
    subtitulo: "Control de asistencia seguro con códigos QR rotativos y validación de tokens",
    categoria: "Full-Stack",
    descripcion: "Plataforma de registro de asistencia que genera códigos QR dinámicos que caducan periódicamente para evitar suplantación o capturas compartidas, registrando horarios exactos y roles de usuario.",
    impacto: "Registro de asistencia sin contacto físico y prevención de fraudes con QR estáticos.",
    arqutectura: [
      "Generación y validación de tokens temporales rotativos en backend.",
      "Base de datos NoSQL en MongoDB para registros de usuarios y checadas.",
      "Panel administrativo con filtros por fecha y exportación de reportes.",
    ],
    stack: ["Python", "FastAPI", "MongoDB", "Vue / Next.js", "JWT / Tokens"],
    captura: "/capturas/checador.png",
    repoUrl: "https://github.com/espadas5/sistema-checador-qr",
    icono: <QrCode className="h-5 w-5 text-purple-400" />
  },
  {
    id: "excel",
    titulo: "Gestor Web Multi-Hoja de Excel con Control de Roles",
    subtitulo: "Centralización de múltiples libros de cálculo en una sola interfaz web con permisos por rol",
    categoria: "Full-Stack",
    descripcion: "Plataforma web diseñada para evitar tener decenas de pestañas de Google Sheets abiertas. Centraliza múltiples libros y hojas de Excel (conservando sus propias funciones y lógica) con un sistema de autenticación donde cada rol solo visualiza y edita las hojas autorizadas para su área.",
    impacto: "Eliminación de dispersión en hojas de cálculo y control estricto de edición por departamento.",
    arqutectura: [
      "Backend ligero en Python + Flask para lectura, filtrado y guardado seguro de libros de Excel.",
      "Sistema de autenticación y control de acceso basado en roles (RBAC) por hoja.",
      "Interfaz reactiva en Vue.js con búsqueda, paginación y edición directa en navegador.",
    ],
    stack: ["Python", "MongoDB", "Flask", "JWT", "GSpread", "OpenPyXL / Pandas", "Werkzeug", "Vue.js", "Control de Roles"],
    captura: "/capturas/excel.png",
    repoUrl: "https://github.com/espadas5/gestor-google-sheets",
    icono: <FileSpreadsheet className="h-5 w-5 text-emerald-400" />
  },
];

export default function PortafolioDeveloperPage() {
  const [filtroCategoria, setFiltroCategoria] = useState<string>("Todos");
  const [proyectoActivo, setProyectoActivo] = useState<Proyecto | null>(null);

  const categorias = ["Todos", "Automatización", "Redes & Monitoreo", "Full-Stack"];

  const proyectosFiltrados = filtroCategoria === "Todos" ? PROYECTOS : PROYECTOS.filter((p) => p.categoria === filtroCategoria);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200 font-sans">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-sm">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-emerald-400 font-bold">~/portafolio</span>
            <span className="text-slate-500">$</span>
            <span className="text-slate-300 hidden sm:inline">whoami</span>
          </div>

          <nav className="flex items-center gap-4 text-xs font-mono">
            <a href="#proyectos" className="text-slate-400 hover:text-emerald-400 transition-colors">
              ./proyectos
            </a>
            <a href="#stack" className="text-slate-400 hover:text-emerald-400 transition-colors">
              ./stack
            </a>
            <a href={PERFIL.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 border border-slate-700 hover:border-emerald-500/50 text-slate-200 transition-colors">
              <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" /> Github
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-20">
        <section className="space-y-6 pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/50 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponible para proyectos & desarrollo Full-Stack
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {PERFIL.nombre}
            </h1>
            <p className="text-lg sm:text-xl font-mono text-emerald-400">
              &gt; {PERFIL.rol}
            </p>
            <p className="max-w-2xl text-slate-400 leading-relaxed text-sm sm:text-base">
              {PERFIL.resumen}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-xs">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-slate-500">// SISTEMAS EN PRODUCCIÓN</div>
              <div className="text-xl font-bold text-white mt-1">5 Apps Reales</div>
              <div className="text-emerald-400 mt-0.5">Automatización & TI</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-slate-500">// BACKEND CORE</div>
              <div className="text-xl font-bold text-white mt-1">Python & APIs</div>
              <div className="text-cyan-400 mt-0.5">FastAPI • Flask • Asyncio</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-slate-500">// FRONTEND & DATOS</div>
              <div className="text-xl font-bold text-white mt-1">Next.js y Vue</div>
              <div className="text-purple-400 mt-0.5">SQLite • MongoDB • Excel</div>
            </div>
          </div>
        </section>

        <section id="proyectos" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-mono">
                <Code2 className="h-6 w-6 text-emerald-400" />
                Proyectos Destacados
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Haz clic en cualquier proyecto para inspeccionar su arquitectura técnica y capturas.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {categorias.map((cat) => (
                <button key={cat} onClick={() => setFiltroCategoria(cat)} className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${filtroCategoria === cat ? "bg-emerald-500/20 border-emerald-500 text-emerald-300" : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {proyectosFiltrados.map((proyecto) => (
              <div key={proyecto.id} onClick={() => setProyectoActivo(proyecto)} className="group rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 p-5 flex flex-col justify-between transition-all cursor-pointer hover:bg-slate-900">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                      {proyecto.icono}
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                      {proyecto.categoria}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {proyecto.titulo}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {proyecto.subtitulo}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300/90 leading-relaxed">
                    {proyecto.descripcion}
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {proyecto.stack.map((tech) => (
                      <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-emerald-300/90 border border-slate-800">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-emerald-400">
                    <span>Ver arquitectura y detalles</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2 font-mono border-b border-slate-800 pb-4">
            <Cpu className="h-6 w-6 text-emerald-400" />
            Stack & Herramientas
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-mono text-emerald-400 font-semibold">
                <Server className="h-4 w-4" /> Backend & Automatización
              </div>
              <ul className="space-y-1.5 text-slate-300 text-xs font-mono">
                <li>• Python 3 (FastAPI, Flask, Asyncio)</li>
                <li>• Procesamiento de Datos (Pandas, OpenPyXL)</li>
                <li>• Generación Documental (docxtpl, Jinja2)</li>
                <li>• Redes & Sockets (ICMP, TCP Port Scanning)</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-mono text-cyan-400 font-semibold">
                <Code2 className="h-4 w-4" /> Frontend & UI
              </div>
              <ul className="space-y-1.5 text-slate-300 text-xs font-mono">
                <li>• Next.js (App Router) & React</li>
                <li>• TypeScript & JavaScript (ES6+)</li>
                <li>• Vue.js</li>
                <li>• Tailwind CSS & HTML5 Canvas API</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-mono text-purple-400 font-semibold">
                <Terminal className="h-4 w-4" /> Datos & Despliegue
              </div>
              <ul className="space-y-1.5 text-slate-300 text-xs font-mono">
                <li>• SQLite & MongoDB</li>
                <li>• Control de Versiones con Git & Github</li>
                <li>• Autenticación JWT & Control de Roles</li>
                <li>• Despliegue en Vercel & Servidores Locales</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs font-mono text-slate-500">
        Construido con Next.js & Tailwind CSS • {PERFIL.nombre} (2026)
      </footer>

      {proyectoActivo && (
        <div onClick={() => setProyectoActivo(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-emerald-400">
                  // {proyectoActivo.categoria}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {proyectoActivo.titulo}
                </h3>
              </div>
              <button onClick={() => setProyectoActivo(null)} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center min-h-\[160px\]">
              <img src={proyectoActivo.captura} alt={proyectoActivo.titulo} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} className="w-full max-h-64 object-cover" />
              <span className="text-xs font-mono text-slate-500 p-4 text-center">
                Coloca tu captura en public/{proyectoActivo.captura} para mostrarla aquí
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Impacto operativo:</span> {proyectoActivo.impacto}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Arquitectura y Solución Técnica
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {proyectoActivo.arqutectura.map((punto, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">→</span>
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border border-slate-800">
              <div className="flex flex-wrap gap-1.5">
                {proyectoActivo.stack.map((tech) => (
                  <span key={tech} className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-950 text-emerald-300 border border-slate-800">
                    {tech}
                  </span>
                ))}
              </div>

              <a href={proyectoActivo.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs transition-colors">
                <FolderGit2 className="h-4 w-4" /> Ver código en Github
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}