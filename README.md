# Portfólio — Gustavo da Rocha Viana

Portfólio pessoal de engenharia de software desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

## Estado atual

Estrutura inicial da aplicação, tipagem e pastas públicas. O conteúdo visual ainda não foi implementado.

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

docs/                    # Documentação operacional
tests/                   # Testes futuros
```

## Preparação no computador pessoal

Consulte `docs/downloads-needed.md` antes da instalação. Nenhuma ferramenta foi instalada no computador usado nesta etapa.

## Comandos quando as dependências estiverem instaladas

```powershell
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```
