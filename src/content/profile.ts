export type PortfolioMode = "recruiter" | "explorer";

export const profile = {
  name: "Geovanne Souza Paes",
  shortName: "Geovanne",
  role: "Software Engineer · Desenvolvedor FullStack",
  headline: "Java e Angular com olhar de arquitetura, confiabilidade e evolução contínua.",
  location: "Praia Grande, São Paulo",
  photo: {
    src: "/geovanne-placeholder.jpg",
    alt: "Foto de Geovanne Souza Paes",
    status: "foto placeholder",
  },
  linkedin: "https://www.linkedin.com/in/geovanne-souza-paes-072746111/",
  summary:
    "Mais de 10 anos construindo software, com trajetória desde o estágio em 2014. Atuo no desenvolvimento FullStack com Java e Angular, já exerci liderança técnica com revisão de merge requests e uso IA no dia a dia para acelerar entregas sem abrir mão de qualidade.",
  focus:
    "Meu foco atual de evolução está em arquitetura de software, System Design e observabilidade — entender sistemas como um todo para tomar decisões melhores, diagnosticar problemas mais rápido e construir soluções mais confiáveis.",
  signals: [
    {
      label: "experiência",
      value: "10+ anos",
      detail: "trajetória em software desde 2014",
    },
    {
      label: "especialidade",
      value: "Java + Angular",
      detail: "desenvolvimento FullStack",
    },
    {
      label: "liderança",
      value: "LT",
      detail: "liderança técnica e revisão de merge requests",
    },
    {
      label: "observabilidade",
      value: "Dynatrace",
      detail: "diagnóstico e confiabilidade em produção",
    },
    {
      label: "idioma",
      value: "Inglês intermediário",
      detail: "leitura técnica e comunicação em evolução",
    },
    {
      label: "foco atual",
      value: "System Design",
      detail: "arquitetura e sistemas distribuídos",
    },
  ],
  experience: [
    {
      period: "desde mar. 2022",
      company: "Almaviva Solutions",
      role: "Desenvolvedor FullStack",
      description:
        "Desenvolvimento FullStack com Java e Angular, atuando na evolução de sistemas corporativos com Spring Boot, Hibernate/JPA, DB2, Docker, GCP, GitLab e Dynatrace.",
      tags: ["Java", "Angular", "Spring Boot", "DB2", "GCP"],
    },
    {
      period: "2020 — 2022",
      company: "SOC",
      role: "Desenvolvedor Java",
      description:
        "Atuação em desenvolvimento Java, consolidando a base de backend que sustenta minha especialização atual em sistemas corporativos.",
      tags: ["Java", "Backend", "Sistemas corporativos"],
    },
    {
      period: "trajetória anterior",
      company: "Stefanini · Cognizant",
      role: "Desenvolvimento de software",
      description:
        "Passagens por consultorias de tecnologia que ampliaram minha experiência com diferentes contextos, equipes e formas de entrega. Períodos e detalhes serão complementados na revisão do conteúdo.",
      tags: ["Consultoria", "Entrega de software", "Trabalho em equipe"],
    },
    {
      period: "2014",
      company: "Início da trajetória",
      role: "Estagiário de desenvolvimento",
      description:
        "Começo da carreira em software, ponto de partida de uma trajetória de mais de uma década aprendendo, entregando e evoluindo tecnicamente.",
      tags: ["Fundamentos", "Aprendizado contínuo"],
    },
  ],
  responsibilities: [
    "Desenvolvimento FullStack com Java e Angular",
    "Liderança técnica e revisão de merge requests",
    "Observabilidade e diagnóstico com Dynatrace",
    "Uso prático de IA no desenvolvimento do dia a dia",
    "Evolução de sistemas corporativos com foco em qualidade",
  ],
  stackGroups: [
    {
      title: "Backend",
      code: "svc/backend",
      items: ["Java", "Spring Boot", "Hibernate", "JPA"],
      description: "Serviços, regras de negócio e evolução de sistemas corporativos.",
    },
    {
      title: "Frontend",
      code: "ui/angular",
      items: ["Angular"],
      description: "Interfaces corporativas conectadas a APIs e fluxos de negócio.",
    },
    {
      title: "Dados",
      code: "db/relational",
      items: ["DB2", "JPA", "Hibernate"],
      description: "Persistência relacional e mapeamento objeto-relacional.",
    },
    {
      title: "Cloud & DevOps",
      code: "platform/gcp",
      items: ["GCP", "Docker", "GitLab"],
      description: "Containers, versionamento, colaboração e ambiente em nuvem.",
    },
    {
      title: "Observabilidade & qualidade",
      code: "ops/signals",
      items: ["Dynatrace", "Revisão de MRs", "Liderança técnica", "IA aplicada"],
      description: "Sinais de produção, qualidade de código e apoio à decisão técnica.",
    },
  ],
  cases: [
    {
      status: "Case em construção",
      title: "Modernização e evolução Java + Angular",
      theme: "Sistemas corporativos que precisam evoluir sem parar a operação.",
      description:
        "Espaço reservado para detalhar um case real de evolução FullStack: contexto, restrições, decisões de arquitetura, trade-offs e resultado.",
      nextStep: "Preencher com Geovanne: sistema, papel, decisões e impacto comprovável.",
      tags: ["Java", "Angular", "Spring Boot", "DB2"],
    },
    {
      status: "Case em construção",
      title: "Observabilidade e confiabilidade com Dynatrace",
      theme: "Transformar sinais de produção em diagnóstico e ação.",
      description:
        "Espaço reservado para um case de investigação e melhoria de confiabilidade, mostrando como métricas, traces e logs ajudam a reduzir incerteza em incidentes.",
      nextStep: "Preencher com Geovanne: sintoma, investigação, correção e aprendizado.",
      tags: ["Dynatrace", "Observabilidade", "Confiabilidade"],
    },
    {
      status: "Case em construção",
      title: "Liderança técnica e qualidade via revisão de MRs",
      theme: "Qualidade como processo coletivo, não como inspeção final.",
      description:
        "Espaço reservado para mostrar como revisão de merge requests, padrões e mentoria técnica elevam a qualidade e a previsibilidade das entregas.",
      nextStep: "Preencher com Geovanne: contexto do time, práticas adotadas e efeitos observados.",
      tags: ["Liderança técnica", "GitLab", "Qualidade"],
    },
  ],
  notes: [
    {
      type: "Nota de estudo",
      title: "Instrumentação de sistemas distribuídos",
      description:
        "Como logs estruturados, métricas por dependência e rastreamento distribuído transformam um sistema caixa-preta em algo operável — com atenção especial à latência de cauda e à investigação em camadas.",
      tags: ["Observabilidade", "System Design", "Sistemas distribuídos"],
    },
    {
      type: "Nota de estudo",
      title: "Blameless postmortems",
      description:
        "Como analisar incidentes sem procurar culpados: linha do tempo, causa raiz, impacto, ações preventivas e aprendizado organizacional para que a mesma falha não se repita.",
      tags: ["Incidentes", "Confiabilidade", "Cultura de engenharia"],
    },
  ],
  roadmap: [
    {
      title: "Arquitetura & System Design",
      status: "estudando agora",
      description:
        "Componentes, interfaces, escalabilidade, disponibilidade, latência, resiliência e trade-offs de sistemas distribuídos.",
    },
    {
      title: "Observabilidade",
      status: "estudando agora",
      description:
        "Instrumentação, métricas, logs, traces e práticas de operação para diagnosticar sistemas reais com menos achismo.",
    },
    {
      title: "Kafka",
      status: "frente de estudo",
      description:
        "Mensageria e processamento orientado a eventos como próximo passo de evolução em arquitetura backend.",
    },
    {
      title: "Kubernetes",
      status: "frente de estudo",
      description:
        "Orquestração de containers e fundamentos de plataforma, sem apresentar como competência consolidada antes da prática.",
    },
  ],
  education: {
    degree: "Bacharelado em Sistemas de Informação",
    institution: "Universidade Santa Cecília",
    period: "2012–2015",
  },
} as const;

export const navigation = [
  { id: "inicio", label: "Início" },
  { id: "experiencia", label: "Experiência" },
  { id: "stack", label: "Stack" },
  { id: "cases", label: "Cases" },
  { id: "lab", label: "Lab & notas" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contato", label: "Contato" },
] as const;

export const architectureNodes = [
  {
    id: "experiencia",
    label: "Experiência",
    code: "core/career",
    description: "10+ anos, trajetória e responsabilidades",
  },
  {
    id: "stack",
    label: "Stack",
    code: "svc/capabilities",
    description: "Java, Angular, GCP e Dynatrace",
  },
  {
    id: "cases",
    label: "Cases",
    code: "proof/cases",
    description: "Temas reais em construção",
  },
  {
    id: "lab",
    label: "Lab",
    code: "lab/experiments",
    description: "Notas, estudos e experimentos",
  },
  {
    id: "roadmap",
    label: "Roadmap",
    code: "next/evolution",
    description: "System Design, Kafka e Kubernetes",
  },
  {
    id: "contato",
    label: "Contato",
    code: "edge/contact",
    description: "LinkedIn como canal principal",
  },
] as const;
