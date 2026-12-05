# Portfólio — Gustavo da Rocha Viana

Portfólio pessoal de engenharia de software desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

## Estado atual

Portfólio responsivo com páginas de início, projetos, tecnologias, sobre e contato. Os dados editáveis estão separados em `src/data`; os componentes compartilhados ficam em `src/components`.

## Tecnologias planejadas

- Next.js com App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Estrutura principal

```text
src/
├── app/                 # Rotas e layouts do App Router
│   └── (public)/        # Páginas públicas
├── components/
│   ├── layout/          # Header, footer e navegação
│   ├── sections/        # Grandes seções das páginas
│   └── ui/              # Componentes reutilizáveis
├── data/                # Projetos e tecnologias tipados
├── hooks/               # Hooks React reutilizáveis
├── lib/                 # Utilitários e integrações
├── styles/              # Estilos adicionais
└── types/               # Contratos TypeScript públicos

public/
├── fonts/
├── videos/
└── images/
    ├── icons/
    ├── profile/
    └── projects/

assets/
└── video-originals/    # Gravações MKV originais; não são publicadas como arquivos estáticos

docs/                    # Documentação operacional
tests/                   # Testes futuros
```

## Preparação no computador pessoal

Consulte `docs/downloads-needed.md` para preparar outro computador. Para iniciar localmente, instale as dependências (`npm install`) e execute `npm run dev`.

### Foto do perfil

Adicione a foto em `public/images/profile/` e atualize `portraitImage` em `src/data/profile.ts` com o caminho público, por exemplo `/images/profile/gustavo.webp`. Enquanto estiver `null`, o início exibe um placeholder.

### Vídeo de fundo do início

Adicione um MP4 otimizado em `public/videos/` e atualize `heroVideo` em `src/data/profile.ts`, por exemplo `/videos/portfolio-showreel.mp4`. O vídeo é opcional, sem áudio e limitado ao fundo do hero; um overlay escuro preserva a legibilidade do texto. Enquanto estiver `null`, o hero mantém o fundo estático.

### Conteúdo das tecnologias

Atualize a matriz e as descrições em `src/data/technologies.ts`. As categorias e os níveis aceitos estão definidos em `src/types/technology.ts`.

## Comandos quando as dependências estiverem instaladas

```powershell
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```
