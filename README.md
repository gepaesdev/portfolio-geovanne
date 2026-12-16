# Portfólio — Geovanne Souza Paes

Primeira versão navegável do portfólio pessoal de **Geovanne Souza Paes**, construída com **Next.js, TypeScript e Tailwind CSS**.

O conceito é **“Geovanne como um sistema observável”**: clareza e prova profissional para recrutadores, combinadas com identidade visual de arquitetura/observabilidade, lab de estudos e roadmap de evolução.

> Estado atual: protótipo local para revisão. Nenhum deploy foi feito, nenhum domínio foi comprado e nenhuma conta externa foi acessada.

## Como rodar

Pré-requisitos: Node.js e npm.

```bash
cd ~/workspace/portfolio-geovanne
npm install
npm run dev
```

Depois abra <http://localhost:3000>.

### Verificações

```bash
npm run lint
npm run build
npm run start
```

- `npm run dev` inicia o servidor de desenvolvimento.
- `npm run lint` roda o ESLint.
- `npm run build` gera o build de produção.
- `npm run start` serve o build de produção localmente.

## O que já está implementado

- Hero direto para recrutadores, sem afirmar empregador no topo.
- Foto atual de Geovanne adicionada como placeholder no cabeçalho, no nó de identidade do hero e no contato; substituir por uma foto aprovada em maior resolução antes de publicar.
- Alternância funcional **Modo recrutador / Modo explorador**, que muda a ênfase do hero e reordena as seções.
- Painel de sinais com dados reais: 10+ anos, Java + Angular, liderança técnica, Dynatrace, inglês intermediário e foco em System Design.
- Mapa de arquitetura interativo com nós para Experiência, Stack, Cases, Lab, Roadmap e Contato.
- Timeline de experiência sem métricas inventadas.
- Stack agrupada por backend, frontend, dados, cloud/DevOps e observabilidade/qualidade.
- Cases em construção baseados em temas reais, claramente marcados como rascunho.
- Lab/notas sobre instrumentação de sistemas distribuídos e blameless postmortems.
- Roadmap com System Design, observabilidade, Kafka e Kubernetes como estudo.
- Sobre/formação e contato final via LinkedIn.
- Command palette com **Ctrl+K** / **Cmd+K** para navegar pelas seções e alternar modos.
- Layout responsivo, navegação por teclado, foco visível, HTML semântico e suporte a `prefers-reduced-motion`.
- Metadata SEO/Open Graph, JSON-LD de pessoa e `public/llms.txt` com perfil factual legível por IA.
- Conteúdo editável centralizado em `src/content/profile.ts`.

## Estrutura principal

```text
portfolio-geovanne/
├── public/
│   ├── geovanne-placeholder.jpg
│   └── llms.txt
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── PortfolioClient.tsx
│   └── content/
│       └── profile.ts
├── package.json
└── README.md
```

## Conteúdo usado nesta versão

Dados confirmados usados no site:

- Geovanne Souza Paes, Software Engineer / Desenvolvedor FullStack Java e Angular.
- Praia Grande, São Paulo.
- Mais de 10 anos em software, trajetória desde estágio em 2014.
- Almaviva Solutions como Desenvolvedor FullStack desde março de 2022, conforme experiência registrada.
- SOC em função Java de 2020 a 2022.
- Passagens por Stefanini e Cognizant, sem datas inventadas.
- Bacharelado em Sistemas de Informação pela Universidade Santa Cecília, 2012–2015.
- Inglês intermediário.
- Stack: Java, Angular, Spring Boot, Hibernate, JPA, DB2, Docker, GCP, Dynatrace e GitLab.
- Experiência como líder técnico (LT), incluindo revisão de merge requests.
- Uso de IA no dia a dia.
- Estudos em arquitetura, System Design e observabilidade.
- Kafka e Kubernetes apenas como frentes de estudo.

## Pendências de conteúdo

Preencher e revisar com Geovanne antes de publicar:

- [ ] Confirmar o objetivo principal do portfólio: emprego, clientes/freelas ou marca pessoal.
- [ ] Confirmar se o posicionamento deve usar “Senior” ou outro nível.
- [ ] Revisar datas, cargos e descrições de Stefanini e Cognizant.
- [ ] Detalhar responsabilidades e resultados comprováveis por experiência.
- [ ] Escolher 2–3 cases reais e preencher contexto, decisões, trade-offs e impacto.
- [ ] Adicionar projetos pessoais/lab com links reais, se houver.
- [ ] Adicionar GitHub, e-mail público e currículo em PDF.
- [ ] Substituir a foto placeholder atual por uma foto aprovada em maior resolução.
- [ ] Decidir disponibilidade para oportunidades e texto de status.
- [ ] Criar versão em inglês, se o objetivo incluir vagas internacionais.
- [ ] Revisar textos finais do hero, sobre e contato.

### Magna Sistemas / Almaviva Solutions

A tarefa inicial registrava uma divergência entre **Magna Sistemas** no headline do LinkedIn e **Almaviva Solutions** na experiência. Durante a construção, chegou a atualização de que a Almaviva comprou a Magna Sistemas, que é a mesma empresa e que agora são Almaviva.

Nesta versão:

- o hero não afirma empregador;
- a timeline usa **Almaviva Solutions**, conforme a experiência registrada;
- antes de publicar, confirmar o texto final desejado para headline, timeline e eventual menção à Magna Sistemas.

## Próximos passos sugeridos

1. Revisar o protótipo visual e os textos.
2. Preencher cases reais e links pendentes.
3. Adicionar foto, currículo e GitHub.
4. Criar versão EN, se fizer sentido para o objetivo.
5. Publicar primeiro em URL temporária da Vercel para revisão.
6. Escolher e registrar domínio `.me` ou `.dev`, verificando disponibilidade e preço de renovação.
7. Conectar o domínio ao projeto na Vercel e configurar DNS.
8. Revisar SEO, Open Graph, analytics e formulário de contato antes do lançamento público.

## Deploy futuro na Vercel

Nenhum deploy foi executado nesta etapa.

Quando Geovanne aprovar a publicação:

1. Criar ou conectar o repositório do projeto.
2. Importar o projeto na Vercel.
3. Confirmar framework preset **Next.js** e comandos padrão de build.
4. Publicar em domínio `*.vercel.app` para revisão.
5. Registrar o domínio personalizado `.me` ou `.dev` no registrador escolhido ou pela Vercel.
6. Em **Project → Settings → Domains**, adicionar o domínio.
7. Configurar DNS conforme a Vercel indicar:
   - domínio raiz com registro **A**;
   - `www` com **CNAME**; ou
   - nameservers da Vercel, copiando antes registros de e-mail/verificação existentes.
8. Validar HTTPS, redirects `www`/raiz, metadata e links externos.

## Observações de manutenção

- Para alterar textos, experiência, stack, cases, notas e roadmap, edite `src/content/profile.ts`.
- Para alterar layout e interações, edite `src/components/PortfolioClient.tsx`.
- Para alterar cores globais, foco e fundo, edite `src/app/globals.css`.
- Não apresente Kafka ou Kubernetes como competências consolidadas até haver prática comprovável.
- Não adicione métricas, projetos, datas ou links sem confirmação.
