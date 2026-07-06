// ============================================================================
//  Projetos em destaque — edite/ordene à vontade.
//  images: mockups/prints. Salve o PNG em public/projetos/ com o nome indicado
//          (ex.: public/projetos/nextrip.png) que ele aparece sozinho.
//          Pode ter vários por projeto: ['/projetos/nextrip.png', '/projetos/nextrip-2.png']
// ============================================================================

export type Project = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  repo?: string
  live?: string
  images?: string[]
}

export const projects: Project[] = [
  {
    title: 'NexTrip',
    subtitle: 'Plataforma de cupons & turismo',
    description:
      'Meu projeto mais completo: monorepo full-stack com app do consumidor (mobile-first), landing institucional e painel duplo (admin + lojista). Backend Supabase — auth por papel, PostgreSQL com RLS, RPCs, storage e Edge Functions. Cadastro e aprovação de lojistas, plano VIP no Stripe e validação de cupom em tempo real.',
    tags: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    live: 'https://www.nextrip.club',
    images: ['/projetos/nextrip.png'],
  },
  {
    title: 'Lhama Club',
    subtitle: 'SaaS fintech de investimentos',
    description:
      'SaaS de gestão de carteira de investimentos multi-classe: aportes, alocação, cotações e notícias de mercado, agente de IA para análise da carteira, alertas de preço (com WhatsApp) e relatórios em PDF. Auth e banco tipado no Supabase.',
    tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind', 'Supabase', 'Recharts'],
    live: 'https://lhama-club-lp.vercel.app',
    images: ['/projetos/lhama-club.png'],
  },
  {
    title: '3 Porquinhos Delivery',
    subtitle: 'Sistema de delivery completo',
    description:
      'Delivery de ponta a ponta pra uma lanchonete: cardápio + checkout do cliente, painel do restaurante com pedidos em tempo real, financeiro com gráficos, bot de WhatsApp e impressão de comanda térmica. Roda como web e como app desktop (Electron).',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Electron', 'WhatsApp'],
    live: 'https://delivery.tresporquinhos.com/pedido',
    repo: 'https://github.com/nexit-tech/3-PORQUINHOS-DELIVERY',
    images: ['/projetos/3-porquinhos.png'],
  },
  {
    title: 'Pousada Vila Praiana',
    subtitle: 'Site + reservas · Arraial do Cabo',
    description:
      'Site e reservas de uma pousada real: landing trilíngue (PT/EN/ES), widget de reserva integrado ao motor (Cloudbeds) e um painel admin com dashboard de analytics em tempo real — gráficos feitos à mão sobre Supabase Realtime (visitantes, funil, dispositivos).',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Realtime', 'Tailwind'],
    live: 'https://pousada-vila-praiana.vercel.app',
    repo: 'https://github.com/nexit-tech/POUSADA-VILA-PRAIANA',
    images: ['/projetos/pousada-vila-praiana.png'],
  },
  {
    title: 'ZapPoupe',
    subtitle: 'Assistente financeiro pessoal',
    description:
      'Assistente financeiro pessoal e familiar: autenticação real, dashboard com KPIs e gráficos, metas, relatórios e finanças compartilhadas em família — com landing de marketing. Construído com Next.js e Server Actions sobre Supabase.',
    tags: ['Next.js', 'React 19', 'TypeScript', 'Supabase', 'Server Actions'],
    live: 'https://www.zappoupe.com.br',
    repo: 'https://github.com/zappoupe/v0-zap-poupe-financial-assistant',
    images: ['/projetos/zappoupe.png'],
  },
  {
    title: 'IA de Instagram',
    subtitle: 'Responde comentários · @santagroup.gg',
    description:
      'IA que responde automaticamente os comentários do Instagram da Santagroup: lê cada comentário, entende o contexto e responde no tom da marca, direto no perfil @santagroup.gg. Comente por lá pra ver a resposta ao vivo.',
    tags: ['IA', 'OpenAI', 'Instagram API', 'Automação'],
    live: 'https://instagram.com/santagroup.gg',
    images: ['/projetos/santagroup-ia.png'],
  },
  {
    title: 'Nexit Tech',
    subtitle: 'Landing do meu estúdio de software',
    description:
      'Landing e captação de leads do meu estúdio: onboarding/briefing em múltiplas etapas persistido no Supabase, chatbot de IA (NEX AI) integrado a webhook e animações GSAP. No ar em nexit.tech.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'GSAP', 'IA'],
    live: 'https://www.nexit.tech',
    repo: 'https://github.com/nexit-tech/LandingPage-NEXIT',
    images: ['/projetos/nexit.png'],
  },
  {
    title: 'Desktop Tasks',
    subtitle: 'App desktop de tarefas (Tauri/Rust)',
    description:
      'App desktop em formato de widget flutuante: árvore de sub-tarefas aninhadas, offline-first com sincronização em nuvem. Backend nativo em Rust (Tauri) com front em Next.js/React.',
    tags: ['Tauri', 'Rust', 'Next.js', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/nexit-tech/desktop-tasks',
    images: ['/projetos/desktop-tasks.png'],
  },
]
