"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  architectureNodes,
  navigation,
  profile,
  type PortfolioMode,
} from "@/content/profile";

type Command = {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-signal">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function Chip({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "signal" | "amber" }) {
  const tones = {
    default: "border-slate-600/70 bg-slate-800/70 text-slate-200",
    signal: "border-emerald-300/35 bg-emerald-300/10 text-emerald-100",
    amber: "border-amber-300/35 bg-amber-300/10 text-amber-100",
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs ${tones[tone]}`}>
      {children}
    </span>
  );
}

function ModeToggle({
  mode,
  onChange,
  compact = false,
}: {
  mode: PortfolioMode;
  onChange: (mode: PortfolioMode) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`inline-flex rounded-full border border-slate-600/80 bg-slate-950/70 p-1 ${compact ? "text-xs" : "text-sm"}`}
      role="group"
      aria-label="Alternar modo de leitura do portfólio"
    >
      <button
        type="button"
        aria-pressed={mode === "recruiter"}
        onClick={() => onChange("recruiter")}
        className={`rounded-full px-3 py-2 font-semibold transition sm:px-4 ${
          mode === "recruiter" ? "bg-signal text-slate-950" : "text-slate-300 hover:text-white"
        }`}
      >
        Modo recrutador
      </button>
      <button
        type="button"
        aria-pressed={mode === "explorer"}
        onClick={() => onChange("explorer")}
        className={`rounded-full px-3 py-2 font-semibold transition sm:px-4 ${
          mode === "explorer" ? "bg-cyan-signal text-slate-950" : "text-slate-300 hover:text-white"
        }`}
      >
        Modo explorador
      </button>
    </div>
  );
}

function ArchitectureMap() {
  return (
    <section id="mapa" className="scroll-mt-28" aria-labelledby="mapa-title">
      <SectionHeading
        id="mapa-title"
        eyebrow="mapa do sistema"
        title="Navegue como quem lê uma arquitetura"
        description="Cada nó leva a uma parte do portfólio. A ideia é simples: experiência, stack, prova, aprendizado e contato conectados — sem esconder o essencial atrás de animação."
      />

      <div className="panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-45 lg:block"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="map-line" x1="0" x2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#67e8f9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#4ade80" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d="M120 105 C360 30 520 180 700 105 S1010 55 1100 120" fill="none" stroke="url(#map-line)" strokeWidth="2" strokeDasharray="7 9" />
          <path d="M130 315 C380 390 560 245 760 320 S1010 370 1090 300" fill="none" stroke="url(#map-line)" strokeWidth="2" strokeDasharray="7 9" />
          <path d="M600 70 V350" fill="none" stroke="url(#map-line)" strokeWidth="2" strokeDasharray="7 9" />
        </svg>

        <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {architectureNodes.map((node, index) => (
            <a
              key={node.id}
              href={`#${node.id}`}
              className="panel-hover group rounded-2xl border border-slate-600/60 bg-slate-950/72 p-5 backdrop-blur"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-cyan-signal">{node.code}</span>
                <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="signal-dot h-2.5 w-2.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                <h3 className="text-xl font-bold text-white group-hover:text-signal">{node.label}</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{node.description}</p>
              <span className="mt-4 inline-block font-mono text-xs font-semibold text-signal">
                abrir nó →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experiencia" className="scroll-mt-28" aria-labelledby="experiencia-title">
      <SectionHeading
        id="experiencia-title"
        eyebrow="core/career"
        title="Experiência sem maquiagem"
        description="Trajetória longa, responsabilidades claras e nenhuma métrica inventada. Os resultados detalhados entram aqui quando forem revisados e comprováveis."
      />

      <div className="grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
        <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[0.45rem] before:top-6 before:w-px before:bg-slate-700 sm:before:left-[0.7rem]">
          {profile.experience.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative pl-8 sm:pl-12">
              <span className="signal-dot absolute left-0 top-7 h-4 w-4 rounded-full border-4 border-slate-950 bg-signal sm:left-1" aria-hidden="true" />
              <article className="panel panel-hover rounded-3xl p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.company}</h3>
                    <p className="mt-1 font-medium text-signal">{item.role}</p>
                  </div>
                  <span className="w-fit rounded-full border border-slate-600 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>

        <aside className="panel h-fit rounded-3xl p-6 lg:sticky lg:top-28" aria-label="Responsabilidades consolidadas">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-signal">
            responsabilidades
          </p>
          <h3 className="mt-3 text-2xl font-bold text-white">O que eu entrego</h3>
          <ul className="mt-5 space-y-4">
            {profile.responsibilities.map((item) => (
              <li key={item} className="flex gap-3 leading-6 text-slate-200">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-300/8 p-4 text-sm leading-6 text-amber-100">
            Kafka e Kubernetes aparecem neste portfólio apenas como frentes de estudo — não como competências consolidadas.
          </div>
        </aside>
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section id="stack" className="scroll-mt-28" aria-labelledby="stack-title">
      <SectionHeading
        id="stack-title"
        eyebrow="svc/capabilities"
        title="Stack atual, agrupada por responsabilidade"
        description="Tecnologias declaradas e usadas no trabalho, organizadas pelo papel que exercem no sistema — não como uma nuvem de palavras-chave."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {profile.stackGroups.map((group) => (
          <article key={group.title} className="panel panel-hover rounded-3xl p-6">
            <p className="font-mono text-xs text-cyan-signal">{group.code}</p>
            <h3 className="mt-3 text-xl font-bold text-white">{group.title}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-300">{group.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Chip key={item} tone="signal">
                  {item}
                </Chip>
              ))}
            </div>
          </article>
        ))}
        <article className="rounded-3xl border border-dashed border-cyan-300/35 bg-cyan-300/6 p-6">
          <p className="font-mono text-xs text-cyan-signal">next/learning</p>
          <h3 className="mt-3 text-xl font-bold text-white">Em estudo</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Arquitetura, System Design e observabilidade são o foco atual. Kafka e Kubernetes entram como evolução planejada.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Chip tone="amber">Kafka · estudo</Chip>
            <Chip tone="amber">Kubernetes · estudo</Chip>
          </div>
        </article>
      </div>
    </section>
  );
}

function CasesSection() {
  return (
    <section id="cases" className="scroll-mt-28" aria-labelledby="cases-title">
      <SectionHeading
        id="cases-title"
        eyebrow="proof/cases"
        title="Cases em construção, temas reais"
        description="Em vez de fingir projetos publicados, esta primeira versão reserva a estrutura dos cases que serão preenchidos com contexto, decisões, trade-offs e resultados reais."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {profile.cases.map((item) => (
          <article key={item.title} className="panel panel-hover flex flex-col rounded-3xl p-6">
            <div className="flex items-center justify-between gap-3">
              <Chip tone="amber">{item.status}</Chip>
              <span className="font-mono text-xs text-slate-500">draft</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold leading-tight text-white">{item.title}</h3>
            <p className="mt-3 font-medium leading-6 text-signal">{item.theme}</p>
            <p className="mt-3 flex-1 leading-7 text-slate-300">{item.description}</p>
            <div className="mt-5 rounded-2xl bg-slate-950/65 p-4 text-sm leading-6 text-slate-300">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-signal">
                próximo passo
              </span>
              <p className="mt-1">{item.nextStep}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function LabSection() {
  return (
    <section id="lab" className="scroll-mt-28" aria-labelledby="lab-title">
      <SectionHeading
        id="lab-title"
        eyebrow="lab/notes"
        title="Lab & notas de estudo"
        description="O lado explorador do sistema: aprendizados organizados a partir de temas que estou estudando para evoluir como engenheiro de software."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {profile.notes.map((note) => (
          <article key={note.title} className="panel panel-hover rounded-3xl p-6 sm:p-7">
            <Chip tone="signal">{note.type}</Chip>
            <h3 className="mt-5 text-2xl font-bold leading-tight text-white">{note.title}</h3>
            <p className="mt-3 leading-7 text-slate-300">{note.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 rounded-3xl border border-dashed border-slate-600 bg-slate-950/45 p-6 text-slate-300">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-signal">
          lab em formação
        </span>
        <p className="mt-2 max-w-3xl leading-7">
          Experimentos, demos e projetos pessoais entram aqui quando forem selecionados e documentados. Por enquanto, o lab mostra o processo de estudo — sem links inventados.
        </p>
      </div>
    </section>
  );
}

function RoadmapSection() {
  return (
    <section id="roadmap" className="scroll-mt-28" aria-labelledby="roadmap-title">
      <SectionHeading
        id="roadmap-title"
        eyebrow="next/evolution"
        title="Agora & roadmap"
        description="Transparência sobre o que estou aprofundando e o que ainda é estudo. Evolução declarada com honestidade também é sinal de maturidade técnica."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {profile.roadmap.map((item) => (
          <article key={item.title} className="panel panel-hover rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <Chip tone={item.status === "estudando agora" ? "signal" : "amber"}>{item.status}</Chip>
            </div>
            <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutContactSection() {
  return (
    <section id="contato" className="scroll-mt-28" aria-labelledby="contato-title">
      <div className="panel overflow-hidden rounded-[2rem]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-6 sm:p-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-signal">
              edge/contact
            </p>
            <h2 id="contato-title" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Vamos conversar sobre sistemas que precisam evoluir com confiança?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Sou {profile.name}, desenvolvedor FullStack em {profile.location}. Minha base é Java e Angular; meu foco de evolução é arquitetura, System Design e observabilidade.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-slate-400">formação</dt>
                <dd className="mt-2 font-semibold text-white">{profile.education.degree}</dd>
                <dd className="text-sm text-slate-300">
                  {profile.education.institution} · {profile.education.period}
                </dd>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-slate-400">localização</dt>
                <dd className="mt-2 font-semibold text-white">{profile.location}</dd>
                <dd className="text-sm text-slate-300">Inglês intermediário</dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-slate-700/70 bg-slate-950/55 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <div className="flex items-center gap-4">
              <Image
                src={profile.photo.src}
                alt=""
                width={150}
                height={150}
                sizes="64px"
                className="h-16 w-16 shrink-0 rounded-2xl border border-cyan-300/35 object-cover object-[50%_35%]"
              />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-signal">
                  canal principal
                </p>
                <p className="mt-1 font-semibold text-white">{profile.name}</p>
              </div>
            </div>
            <h3 className="mt-3 text-2xl font-bold text-white">LinkedIn</h3>
            <p className="mt-3 leading-7 text-slate-300">
              É o canal confirmado para contato nesta primeira versão. GitHub, e-mail público e currículo serão adicionados quando forem fornecidos e revisados.
            </p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-signal px-6 py-3.5 font-bold text-slate-950 transition hover:bg-emerald-200"
            >
              Falar comigo no LinkedIn ↗
            </a>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Canais ainda não adicionados">
              <span aria-disabled="true" className="rounded-full border border-dashed border-slate-600 px-3 py-1 font-mono text-xs text-slate-500">
                GitHub · em breve
              </span>
              <span aria-disabled="true" className="rounded-full border border-dashed border-slate-600 px-3 py-1 font-mono text-xs text-slate-500">
                Currículo · em breve
              </span>
              <span aria-disabled="true" className="rounded-full border border-dashed border-slate-600 px-3 py-1 font-mono text-xs text-slate-500">
                E-mail · em breve
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioClient() {
  const [mode, setMode] = useState<PortfolioMode>("recruiter");
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCommand, setActiveCommand] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...navigation.map((item) => ({
        id: `go-${item.id}`,
        label: `Ir para ${item.label}`,
        hint: "seção",
        keywords: `${item.label} navegar seção`,
        run: () => scrollToSection(item.id),
      })),
      {
        id: "go-mapa",
        label: "Ir para Mapa do sistema",
        hint: "arquitetura",
        keywords: "mapa arquitetura nós sistema",
        run: () => scrollToSection("mapa"),
      },
      {
        id: "mode-recruiter",
        label: "Ativar Modo recrutador",
        hint: "experiência primeiro",
        keywords: "recrutador emprego experiência stack contato",
        run: () => setMode("recruiter"),
      },
      {
        id: "mode-explorer",
        label: "Ativar Modo explorador",
        hint: "lab primeiro",
        keywords: "explorador lab artigos roadmap notas",
        run: () => setMode("explorer"),
      },
      {
        id: "linkedin",
        label: "Abrir LinkedIn",
        hint: "contato externo",
        keywords: "linkedin contato perfil",
        run: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
      },
    ],
    [],
  );

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pt-BR");
    if (!normalized) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint} ${command.keywords}`.toLocaleLowerCase("pt-BR").includes(normalized),
    );
  }, [commands, query]);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveCommand(0);
    setPaletteOpen(true);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === "k") {
        event.preventDefault();
        if (paletteOpen) {
          setPaletteOpen(false);
        } else {
          openPalette();
        }
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPalette, paletteOpen]);

  useEffect(() => {
    if (paletteOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [paletteOpen]);

  function runCommand(command: Command) {
    setPaletteOpen(false);
    command.run();
  }

  const sections: Record<string, React.ReactNode> = {
    mapa: <ArchitectureMap key="mapa" />,
    experiencia: <ExperienceSection key="experiencia" />,
    stack: <StackSection key="stack" />,
    cases: <CasesSection key="cases" />,
    lab: <LabSection key="lab" />,
    roadmap: <RoadmapSection key="roadmap" />,
    contato: <AboutContactSection key="contato" />,
  };

  const sectionOrder =
    mode === "recruiter"
      ? ["mapa", "experiencia", "stack", "cases", "lab", "roadmap", "contato"]
      : ["mapa", "lab", "roadmap", "cases", "experiencia", "stack", "contato"];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#conteudo"
        className="sr-only z-[70] rounded-full bg-signal px-4 py-2 font-bold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-50 border-b border-slate-700/60 bg-[#0a0e13]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-3" aria-label="Geovanne Souza Paes — início">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-emerald-300/35 bg-emerald-300/10">
              <Image
                src={profile.photo.src}
                alt=""
                width={150}
                height={150}
                sizes="40px"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-bold text-white">Geovanne Souza Paes</span>
              <span className="block truncate font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                sistema observável
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              className="hidden items-center gap-2 rounded-full border border-slate-600 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-signal hover:text-white sm:inline-flex"
              aria-label="Abrir busca rápida com Ctrl K"
            >
              <span>Buscar</span>
              <kbd className="rounded border border-slate-600 bg-slate-950 px-1.5 py-0.5">Ctrl K</kbd>
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-signal px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-200 md:inline-flex"
            >
              Contato ↗
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-600 text-xl text-white xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav id="menu-mobile" className="border-t border-slate-700/60 px-4 py-3 xl:hidden" aria-label="Menu móvel">
            <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium text-slate-200 hover:bg-slate-800 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openPalette();
                }}
                className="rounded-xl px-4 py-3 text-left font-medium text-signal hover:bg-slate-800"
              >
                Busca rápida · Ctrl+K
              </button>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="conteudo" className="relative">
        <section id="inicio" className="relative scroll-mt-28 overflow-hidden">
          <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:pb-20 lg:pt-20">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-100">
                  <span className="signal-dot h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                  sistema operacional
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  {profile.location}
                </span>
              </div>

              <p className="mt-8 font-mono text-sm font-semibold uppercase tracking-[0.24em] text-cyan-signal">
                {profile.role}
              </p>
              <h1 className="text-balance mt-4 text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="text-balance mt-6 max-w-3xl text-2xl font-semibold leading-snug text-slate-100 sm:text-3xl">
                {profile.headline}
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                {mode === "recruiter" ? profile.summary : profile.focus}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={mode === "recruiter" ? "#experiencia" : "#lab"}
                  className="inline-flex items-center justify-center rounded-full bg-signal px-6 py-3.5 font-bold text-slate-950 transition hover:bg-emerald-200"
                >
                  {mode === "recruiter" ? "Ver experiência" : "Explorar lab & notas"}
                </a>
                <a
                  href="#cases"
                  className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-slate-950/55 px-6 py-3.5 font-bold text-white transition hover:border-cyan-signal hover:text-cyan-signal"
                >
                  Ver cases em construção
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-slate-950/55 px-6 py-3.5 font-bold text-white transition hover:border-signal hover:text-signal"
                >
                  LinkedIn ↗
                </a>
              </div>

              <div className="mt-9">
                <ModeToggle mode={mode} onChange={setMode} />
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400" aria-live="polite">
                  {mode === "recruiter"
                    ? "Modo recrutador ativo: experiência, stack e contato aparecem primeiro."
                    : "Modo explorador ativo: lab, notas e roadmap sobem na página."}
                </p>
              </div>
            </div>

            <aside className="panel relative overflow-hidden rounded-[2rem] p-6 sm:p-7" aria-label="Resumo do sistema profissional">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-emerald-300/12 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <figure className="relative w-fit shrink-0">
                    <span className="absolute -inset-2 rounded-[1.75rem] border border-dashed border-emerald-300/30" aria-hidden="true" />
                    <Image
                      src={profile.photo.src}
                      alt={profile.photo.alt}
                      width={150}
                      height={150}
                      sizes="128px"
                      preload
                      className="relative h-32 w-32 rounded-3xl border border-emerald-300/40 object-cover object-[50%_35%] shadow-2xl shadow-emerald-950/40"
                    />
                    <span className="signal-dot absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-4 border-slate-950 bg-signal" aria-hidden="true" />
                    <figcaption className="sr-only">{profile.photo.alt}</figcaption>
                  </figure>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">identity/node</p>
                        <h2 className="mt-2 text-2xl font-bold text-white">geovanne.dev-system</h2>
                      </div>
                      <span className="rounded-full border border-emerald-300/35 bg-emerald-300/10 px-3 py-1 font-mono text-xs font-bold text-emerald-100">
                        healthy
                      </span>
                    </div>
                    <p className="mt-3 leading-6 text-slate-300">
                      {profile.name} · {profile.location}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Chip tone="signal">Java + Angular</Chip>
                      <Chip>{profile.photo.status}</Chip>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 font-mono text-sm">
                  <span className="text-slate-500">runtime</span>
                  <span className="text-slate-100">Java · Angular · Spring Boot</span>
                  <span className="text-slate-500">platform</span>
                  <span className="text-slate-100">GCP · Docker · GitLab</span>
                  <span className="text-slate-500">signals</span>
                  <span className="text-slate-100">Dynatrace · observabilidade</span>
                  <span className="text-slate-500">leadership</span>
                  <span className="text-slate-100">LT · revisão de merge requests</span>
                  <span className="text-slate-500">learning</span>
                  <span className="text-amber-100">System Design · Kafka · Kubernetes</span>
                </div>

                <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-950/65 p-4">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>trajetória</span>
                    <span>2014 → hoje</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800" aria-hidden="true">
                    <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Mais de uma década evoluindo de fundamentos para sistemas corporativos, liderança técnica e arquitetura.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openPalette}
                  className="mt-6 flex w-full items-center justify-between rounded-2xl border border-slate-600 bg-slate-950/70 px-4 py-3 text-left font-mono text-sm text-slate-300 transition hover:border-signal hover:text-white"
                >
                  <span>⌕ navegar pelo sistema</span>
                  <kbd className="rounded border border-slate-600 px-2 py-1 text-xs">Ctrl K</kbd>
                </button>
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Painel de sinais profissionais">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {profile.signals.map((signal) => (
              <article key={signal.label} className="panel panel-hover rounded-3xl p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {signal.label}
                </p>
                <p className="mt-3 text-xl font-black leading-tight text-white">{signal.value}</p>
                <p className="mt-2 text-sm leading-5 text-slate-400">{signal.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          {sectionOrder.map((id) => sections[id])}
        </div>
      </main>

      <footer className="border-t border-slate-700/60 bg-slate-950/55">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            <span className="font-bold text-slate-200">Geovanne Souza Paes</span> · portfólio em evolução contínua.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
            <a href="#inicio" className="hover:text-signal">voltar ao topo ↑</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
              LinkedIn ↗
            </a>
            <span>Next.js · TypeScript · Tailwind</span>
          </div>
        </div>
      </footer>

      {paletteOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/78 px-4 pt-[12vh] backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPaletteOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Busca rápida do portfólio"
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-600 bg-[#10161f] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-700 px-5 py-4">
              <span className="font-mono text-signal" aria-hidden="true">⌕</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => { setQuery(event.target.value); setActiveCommand(0); }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setActiveCommand((current) =>
                      filteredCommands.length ? (current + 1) % filteredCommands.length : 0,
                    );
                  }
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setActiveCommand((current) =>
                      filteredCommands.length
                        ? (current - 1 + filteredCommands.length) % filteredCommands.length
                        : 0,
                    );
                  }
                  if (event.key === "Enter" && filteredCommands[activeCommand]) {
                    event.preventDefault();
                    runCommand(filteredCommands[activeCommand]);
                  }
                }}
                placeholder="Buscar seção, modo ou contato…"
                className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-500"
                aria-label="Buscar no portfólio"
              />
              <kbd className="rounded border border-slate-600 px-2 py-1 font-mono text-xs text-slate-400">Esc</kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label="Comandos disponíveis">
              {filteredCommands.length ? (
                filteredCommands.map((command, index) => (
                  <button
                    key={command.id}
                    type="button"
                    role="option"
                    aria-selected={index === activeCommand}
                    onMouseEnter={() => setActiveCommand(index)}
                    onClick={() => runCommand(command)}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition ${
                      index === activeCommand ? "bg-emerald-300/12 text-white" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span className="font-medium">{command.label}</span>
                    <span className="shrink-0 font-mono text-xs text-slate-500">{command.hint}</span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-8 text-center text-slate-400">Nenhum comando encontrado.</p>
              )}
            </div>
            <p className="border-t border-slate-700 px-5 py-3 font-mono text-xs text-slate-500">
              ↑↓ navegar · Enter abrir · Esc fechar
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
