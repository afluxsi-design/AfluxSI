import React from 'react';
import { MessageSquare, Cpu, Globe, ShieldCheck, ArrowRight, Zap, CheckCircle2, Terminal, Activity, Layers } from 'lucide-react';

export function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Header */}
      <header className="border-b border-slate-800/80 bg-[#030712]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/30">
              A
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight font-display bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                AfluxSI
              </span>
              <span className="text-[10px] tracking-widest text-cyan-400 font-mono uppercase -mt-1">Automation Engineering</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#soluciones" className="hover:text-cyan-400 transition">Soluciones</a>
            <a href="#modernizacion" className="hover:text-cyan-400 transition">Blindaje GEO</a>
            <a href="#arquitectura" className="hover:text-cyan-400 transition">Arquitectura</a>
          </nav>
          <div>
            <a
              href="https://wa.me/50765074479?text=Hola%20AfluxSI,%20quiero%20solicitar%20una%20auditoría%20técnica%20y%20de%20velocidad%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/25 flex items-center gap-2 border border-cyan-300/30"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              Auditoría Técnica
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-28 lg:py-36 flex-grow">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wide uppercase shadow-inner shadow-cyan-500/20">
              <Terminal className="w-3.5 h-3.5" /> High-End Automation & AI Systems
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] font-display">
              Ingeniería de Automatización e IA para <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Liderar en Canales Digitales</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto font-sans">
              Diseñamos infraestructura digital robusta, agentes conversacionales inteligentes y sistemas de modernización web continua orientados a la máxima conversión y visibilidad en motores de IA.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="https://wa.me/50765074479?text=Hola%20AfluxSI,%20quiero%20solicitar%20una%20auditoría%20técnica%20y%20de%20velocidad%20web."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-base transition shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-3 border border-cyan-300/30"
              >
                Solicitar Diagnóstico Técnico
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#soluciones"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-base transition flex items-center justify-center backdrop-blur-md"
              >
                Explorar Soluciones
              </a>
            </div>

            {/* Metrics Bar */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-16 border-t border-slate-800/80 max-w-3xl mx-auto">
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
                <div className="text-2xl lg:text-3xl font-bold font-display text-cyan-400">+300%</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">Eficiencia Operativa</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
                <div className="text-2xl lg:text-3xl font-bold font-display text-blue-400">&lt; 2.0s</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">Core Web Vitals LCP</div>
              </div>
              <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
                <div className="text-2xl lg:text-3xl font-bold font-display text-indigo-400">24/7</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">Monitoreo Algorítmico</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section id="soluciones" className="py-28 bg-slate-900/30 border-t border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-cyan-400 font-mono text-xs uppercase tracking-widest">Capacidades del Sistema</div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight font-display">Arquitectura y Soluciones de Ingeniería</h2>
            <p className="text-slate-400">Sistemas modulares diseñados para optimizar operaciones y capturar intención de compra en canales digitales.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 transition duration-300 group space-y-6 backdrop-blur-md shadow-xl hover:shadow-cyan-950/30">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition duration-300">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display">Recepcionista IA 24/7 en WhatsApp</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Asistentes conversacionales avanzados conectados a catálogos y CRMs para calificar prospectos, cotizar y agendar reuniones de forma totalmente autónoma.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Activity className="w-3.5 h-3.5" /> Tiempo de respuesta &lt; 1.2s
              </div>
            </div>

            {/* Card 2 - GEO / Modernización Web */}
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 transition duration-300 group space-y-6 relative overflow-hidden backdrop-blur-md shadow-xl hover:shadow-cyan-950/30">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-cyan-500 to-blue-600 text-slate-950 text-[10px] font-mono font-black px-3 py-1 rounded-bl-xl uppercase tracking-wider shadow-md">
                Core GEO
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition duration-300">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display">Modernización Web & Blindaje GEO</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Aceleración extrema de velocidad móvil y estructuración semántica con Schema.org para asegurar citaciones prioritarias en ChatGPT, Perplexity y Google AI Overviews.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-blue-400">
                <Layers className="w-3.5 h-3.5" /> Sin reconstruir tu web existente
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/50 transition duration-300 group space-y-6 backdrop-blur-md shadow-xl hover:shadow-cyan-950/30">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition duration-300">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display">Orquestación con n8n & APIs</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integración robusta entre pasarelas de pago (Yappy/ACH), bases de datos y software corporativo para automatizar flujos administrativos y logísticos.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Terminal className="w-3.5 h-3.5" /> Alta disponibilidad 99.9%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="arquitectura" className="py-28 border-t border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-400 text-xs font-mono">
              <ShieldCheck className="w-4 h-4" /> Mitigación de Pérdida Orgánica
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight font-display">
              Infraestructura blindada contra cambios de algoritmos
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Ante el fenómeno de las búsquedas sin clic (*Zero-Click Searches*) y la irrupción de los motores generativos, aseguramos que tu negocio mantenga su posición como fuente recomendada mediante parches automatizados y estables.
            </p>
            <ul className="space-y-4 text-sm text-slate-300 font-sans">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span>Mapeo estricto de URLs con redirecciones 301 de salto único.</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span>Inyección de datos estructurados enriquecidos (Schema.org / JSON-LD).</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span>Monitoreo autónomo del Google Search Status Dashboard.</span>
              </li>
            </ul>
          </div>
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-slate-800 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
            <h3 className="text-2xl font-bold font-display">Solicita Diagnóstico de Ingeniería</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Obtén una evaluación técnica detallada sobre la velocidad de tu web actual y tu nivel de visibilidad frente a competidores en ChatGPT y Perplexity.
            </p>
            <a
              href="https://wa.me/50765074479?text=Hola%20AfluxSI,%20quiero%20solicitar%20la%20auditoría%20técnica%20y%20de%20velocidad%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-center transition block shadow-lg shadow-cyan-500/25 font-display border border-cyan-300/30"
            >
              Contactar por WhatsApp (+507 6507-4479)
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/80 bg-[#020617] text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-bold text-xs text-cyan-400">A</div>
            <span className="font-display font-bold text-slate-300">AfluxSI</span>
            <span className="text-xs text-slate-600">© {new Date().getFullYear()}</span>
          </div>
          <p className="text-xs font-mono">Ciudad de Panamá — Ingeniería de Automatización & IA</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
