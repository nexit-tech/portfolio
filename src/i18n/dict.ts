// ============================================================================
//  Dicionário de traduções (PT · EN · ES).
//  Chaves planas "secao.item". Para editar um texto, mude aqui — os componentes
//  leem via t('chave'). Se uma chave faltar num idioma, cai no PT.
// ============================================================================

export type Lang = 'pt' | 'en' | 'es'
export type Dict = Record<string, string>

const pt: Dict = {
  // Hero
  'hero.devWord': 'Desenvolvedor',
  'hero.ctaProjects': 'Ver projetos',
  'hero.ctaContact': 'Falar comigo',
  'hero.scrollAria': 'Rolar para ver mais',

  // Sobre
  'about.eyebrow': '01 — sobre mim',
  'about.heading': 'Quem está por trás do código.',
  'about.bio0':
    'Prazer, me chamo Nathan Rodrigues, tenho 23 anos e sou entusiasta de software na veia. Comecei a programar por paixão — aquele hobby que vira madrugada — e a paixão acabou virando profissão. Por isso faço com gosto: todo dia é fazer o que eu amo.',
  'about.bio1':
    'Construo de tudo — apps mobile, sites, automações, bots, sistemas inteiros. Não curto me prender a uma caixinha: se dá pra tirar do papel, eu topo. E faço porque genuinamente gosto — amo ver uma ideia virar algo que funciona de verdade.',
  'about.bio2':
    'Se eu tivesse que me resumir, seria em uma palavra: persistência. Sou empenhado e trabalho duro até a coisa ficar completa — não largo pela metade e não desisto. No fim é isso: alguém que ama o que faz e não sossega enquanto não fica pronto.',
  'about.statRepos': 'repositórios',
  'about.statLive': 'sistemas no ar',
  'about.statFounder': 'fundador',

  // Projetos (cabeçalho + microcopy)
  'projects.eyebrow': '02 — trabalhos',
  'projects.title': 'Projetos selecionados.',
  'projects.subtitle': 'Clique numa aba pra abrir o projeto.',
  'projects.live': 'Ver ao vivo',
  'projects.code': 'Código',

  // Projetos (conteúdo de cada card)
  'proj.nextrip.subtitle': 'Plataforma de cupons & turismo',
  'proj.nextrip.description':
    'Meu projeto mais completo: monorepo full-stack com app do consumidor (mobile-first), landing institucional e painel duplo (admin + lojista). Backend Supabase — auth por papel, PostgreSQL com RLS, RPCs, storage e Edge Functions. Cadastro e aprovação de lojistas, plano VIP no Stripe e validação de cupom em tempo real.',
  'proj.lhama.subtitle': 'SaaS fintech de investimentos',
  'proj.lhama.description':
    'SaaS de gestão de carteira de investimentos multi-classe: aportes, alocação, cotações e notícias de mercado, agente de IA para análise da carteira, alertas de preço (com WhatsApp) e relatórios em PDF. Auth e banco tipado no Supabase.',
  'proj.porquinhos.subtitle': 'Sistema de delivery completo',
  'proj.porquinhos.description':
    'Delivery de ponta a ponta pra uma lanchonete: cardápio + checkout do cliente, painel do restaurante com pedidos em tempo real, financeiro com gráficos, bot de WhatsApp e impressão de comanda térmica. Roda como web e como app desktop (Electron).',
  'proj.pousada.subtitle': 'Site + reservas · Arraial do Cabo',
  'proj.pousada.description':
    'Site e reservas de uma pousada real: landing trilíngue (PT/EN/ES), widget de reserva integrado ao motor (Cloudbeds) e um painel admin com dashboard de analytics em tempo real — gráficos feitos à mão sobre Supabase Realtime (visitantes, funil, dispositivos).',
  'proj.zappoupe.subtitle': 'Assistente financeiro pessoal',
  'proj.zappoupe.description':
    'Assistente financeiro pessoal e familiar: autenticação real, dashboard com KPIs e gráficos, metas, relatórios e finanças compartilhadas em família — com landing de marketing. Construído com Next.js e Server Actions sobre Supabase.',
  'proj.iainsta.subtitle': 'Responde comentários · @santagroup.gg',
  'proj.iainsta.description':
    'IA que responde automaticamente os comentários do Instagram da Santagroup: lê cada comentário, entende o contexto e responde no tom da marca, direto no perfil @santagroup.gg. Comente por lá pra ver a resposta ao vivo.',
  'proj.nexit.subtitle': 'Landing do meu estúdio de software',
  'proj.nexit.description':
    'Landing e captação de leads do meu estúdio: onboarding/briefing em múltiplas etapas persistido no Supabase, chatbot de IA (NEX AI) integrado a webhook e animações GSAP. No ar em nexit.tech.',
  'proj.desktop.subtitle': 'App desktop de tarefas (Tauri/Rust)',
  'proj.desktop.description':
    'App desktop em formato de widget flutuante: árvore de sub-tarefas aninhadas, offline-first com sincronização em nuvem. Backend nativo em Rust (Tauri) com front em Next.js/React.',

  // Stack
  'stack.eyebrow': '03 — stack',
  'stack.heading': 'Ferramentas do dia a dia.',
  'stack.subtitle': 'Tecnologias que uso pra levar um produto do primeiro commit até a produção.',
  'stack.groupFrontend': 'Front-end',
  'stack.groupBackend': 'Back-end & Dados',
  'stack.groupTools': 'Ferramentas & Deploy',

  // Experiência
  'xp.eyebrow': '04 — experiência',
  'xp.heading': 'Onde trabalho.',
  'xp.subtitle': 'Minha estrada até aqui.',
  'xp.current': '· atual',
  'xp.open': 'Aberto a novos desafios',
  'role.nexit': 'CTO & Co-fundador',
  'role.santagroup': 'Desenvolvedor Júnior',
  'period.two': '2 anos',
  'period.one': '1 ano',

  // Contato
  'contact.eyebrow': '05 — contato',
  'contact.heading': 'Vamos construir algo juntos?',
  'contact.subtitle':
    'Aberto a freelas, projetos e vagas full-stack. Me chame pelo canal que preferir — respondo rápido.',
}

const en: Dict = {
  // Hero
  'hero.devWord': "Developer",
  'hero.ctaProjects': "View projects",
  'hero.ctaContact': "Get in touch",
  'hero.scrollAria': "Scroll to see more",

  // Sobre
  'about.eyebrow': "01 — about me",
  'about.heading': "Who's behind the code.",
  'about.bio0':
    "Nice to meet you — I'm Nathan Rodrigues, 23, and software runs in my veins. I started coding out of pure passion — the kind of hobby that keeps you up until dawn — and that passion eventually became my profession. That's why I do it with joy: every day I get to do what I love.",
  'about.bio1':
    "I build all sorts of things — mobile apps, websites, automations, bots, entire systems. I don't like boxing myself in: if it can be brought to life, I'm in. And I do it because I genuinely enjoy it — I love watching an idea turn into something that actually works.",
  'about.bio2':
    "If I had to sum myself up in one word, it'd be persistence. I'm dedicated and I work hard until the thing is truly finished — I don't leave things half-done and I don't give up. In the end, that's it: someone who loves what he does and won't rest until it's ready.",
  'about.statRepos': "repositories",
  'about.statLive': "live systems",
  'about.statFounder': "founder",

  // Projetos (cabeçalho + microcopy)
  'projects.eyebrow': "02 — work",
  'projects.title': "Selected projects.",
  'projects.subtitle': "Click a tab to open the project.",
  'projects.live': "View live",
  'projects.code': "Code",

  // Projetos (conteúdo)
  'proj.nextrip.subtitle': "Coupons & tourism platform",
  'proj.nextrip.description':
    "My most complete project: a full-stack monorepo with a mobile-first consumer app, a company landing and a dual dashboard (admin + merchant). Supabase back-end — role-based auth, PostgreSQL with RLS, RPCs, storage and Edge Functions. Merchant sign-up and approval, a VIP plan on Stripe and real-time coupon validation.",
  'proj.lhama.subtitle': "Investment fintech SaaS",
  'proj.lhama.description':
    "A SaaS for managing multi-asset investment portfolios: contributions, allocation, quotes and market news, an AI agent for portfolio analysis, price alerts (with WhatsApp) and PDF reports. Auth and a typed database on Supabase.",
  'proj.porquinhos.subtitle': "Complete delivery system",
  'proj.porquinhos.description':
    "End-to-end delivery for a diner: customer menu + checkout, a restaurant dashboard with real-time orders, financials with charts, a WhatsApp bot and thermal order-ticket printing. Runs both as a web app and a desktop app (Electron).",
  'proj.pousada.subtitle': "Site + bookings · Arraial do Cabo",
  'proj.pousada.description':
    "Website and bookings for a real guesthouse: a trilingual landing (PT/EN/ES), a booking widget wired into the engine (Cloudbeds) and an admin panel with a real-time analytics dashboard — hand-built charts on top of Supabase Realtime (visitors, funnel, devices).",
  'proj.zappoupe.subtitle': "Personal finance assistant",
  'proj.zappoupe.description':
    "A personal and family finance assistant: real authentication, a dashboard with KPIs and charts, goals, reports and shared family finances — plus a marketing landing. Built with Next.js and Server Actions on top of Supabase.",
  'proj.iainsta.subtitle': "Replies to comments · @santagroup.gg",
  'proj.iainsta.description':
    "An AI that automatically replies to comments on Santagroup's Instagram: it reads each comment, understands the context and responds in the brand's voice, right on the @santagroup.gg profile. Drop a comment there to see it reply live.",
  'proj.nexit.subtitle': "Landing for my software studio",
  'proj.nexit.description':
    "Landing and lead capture for my studio: a multi-step onboarding/briefing persisted in Supabase, an AI chatbot (NEX AI) wired to a webhook and GSAP animations. Live at nexit.tech.",
  'proj.desktop.subtitle': "Desktop task app (Tauri/Rust)",
  'proj.desktop.description':
    "A desktop app shaped like a floating widget: a tree of nested sub-tasks, offline-first with cloud sync. Native Rust back-end (Tauri) with a Next.js/React front-end.",

  // Stack
  'stack.eyebrow': "03 — stack",
  'stack.heading': "My everyday tools.",
  'stack.subtitle': "The technologies I use to take a product from the first commit all the way to production.",
  'stack.groupFrontend': "Front-end",
  'stack.groupBackend': "Back-end & Data",
  'stack.groupTools': "Tools & Deploy",

  // Experiência
  'xp.eyebrow': "04 — experience",
  'xp.heading': "Where I work.",
  'xp.subtitle': "The road that got me here.",
  'xp.current': "· current",
  'xp.open': "Open to new challenges",
  'role.nexit': "CTO & Co-founder",
  'role.santagroup': "Junior Developer",
  'period.two': "2 years",
  'period.one': "1 year",

  // Contato
  'contact.eyebrow': "05 — contact",
  'contact.heading': "Want to build something together?",
  'contact.subtitle':
    "Open to freelance work, projects and full-stack roles. Reach out on whatever channel you prefer — I reply fast.",
}

const es: Dict = {
  // Hero
  'hero.devWord': "Desarrollador",
  'hero.ctaProjects': "Ver proyectos",
  'hero.ctaContact': "Hablemos",
  'hero.scrollAria': "Desplázate para ver más",

  // Sobre
  'about.eyebrow': "01 — sobre mí",
  'about.heading': "Quién está detrás del código.",
  'about.bio0':
    "Un gusto, me llamo Nathan Rodrigues, tengo 23 años y soy entusiasta del software hasta la médula. Empecé a programar por pasión —ese hobby que se estira hasta la madrugada— y esa pasión terminó volviéndose profesión. Por eso lo hago con ganas: cada día es hacer lo que amo.",
  'about.bio1':
    "Construyo de todo —apps mobile, sitios, automatizaciones, bots, sistemas enteros. No me gusta encasillarme: si se puede sacar del papel, me sumo. Y lo hago porque genuinamente me gusta —amo ver cómo una idea se convierte en algo que funciona de verdad.",
  'about.bio2':
    "Si tuviera que resumirme, sería en una palabra: persistencia. Soy dedicado y trabajo duro hasta que la cosa quede completa —no dejo nada a medias y no me rindo. Al final es eso: alguien que ama lo que hace y no descansa hasta verlo terminado.",
  'about.statRepos': "repositorios",
  'about.statLive': "sistemas en producción",
  'about.statFounder': "fundador",

  // Projetos (cabeçalho + microcopy)
  'projects.eyebrow': "02 — trabajos",
  'projects.title': "Proyectos seleccionados.",
  'projects.subtitle': "Haz clic en una pestaña para abrir el proyecto.",
  'projects.live': "Ver en vivo",
  'projects.code': "Código",

  // Projetos (conteúdo)
  'proj.nextrip.subtitle': "Plataforma de cupones & turismo",
  'proj.nextrip.description':
    "Mi proyecto más completo: monorepo full-stack con app del consumidor (mobile-first), landing institucional y panel doble (admin + comerciante). Backend Supabase —auth por rol, PostgreSQL con RLS, RPCs, storage y Edge Functions. Registro y aprobación de comerciantes, plan VIP en Stripe y validación de cupón en tiempo real.",
  'proj.lhama.subtitle': "SaaS fintech de inversiones",
  'proj.lhama.description':
    "SaaS de gestión de cartera de inversiones multiclase: aportes, asignación, cotizaciones y noticias de mercado, agente de IA para análisis de la cartera, alertas de precio (con WhatsApp) y reportes en PDF. Auth y base de datos tipada en Supabase.",
  'proj.porquinhos.subtitle': "Sistema de delivery completo",
  'proj.porquinhos.description':
    "Delivery de punta a punta para un local de comida rápida: menú + checkout del cliente, panel del restaurante con pedidos en tiempo real, finanzas con gráficos, bot de WhatsApp e impresión de comanda térmica. Funciona como web y como app desktop (Electron).",
  'proj.pousada.subtitle': "Sitio + reservas · Arraial do Cabo",
  'proj.pousada.description':
    "Sitio y reservas de una posada real: landing trilingüe (PT/EN/ES), widget de reserva integrado al motor (Cloudbeds) y un panel admin con dashboard de analytics en tiempo real —gráficos hechos a mano sobre Supabase Realtime (visitantes, embudo, dispositivos).",
  'proj.zappoupe.subtitle': "Asistente financiero personal",
  'proj.zappoupe.description':
    "Asistente financiero personal y familiar: autenticación real, dashboard con KPIs y gráficos, metas, reportes y finanzas compartidas en familia —con landing de marketing. Construido con Next.js y Server Actions sobre Supabase.",
  'proj.iainsta.subtitle': "Responde comentarios · @santagroup.gg",
  'proj.iainsta.description':
    "IA que responde automáticamente los comentarios de Instagram de Santagroup: lee cada comentario, entiende el contexto y responde en el tono de la marca, directo en el perfil @santagroup.gg. Comenta por ahí para ver la respuesta en vivo.",
  'proj.nexit.subtitle': "Landing de mi estudio de software",
  'proj.nexit.description':
    "Landing y captación de leads de mi estudio: onboarding/briefing en múltiples etapas persistido en Supabase, chatbot de IA (NEX AI) integrado a webhook y animaciones GSAP. En vivo en nexit.tech.",
  'proj.desktop.subtitle': "App desktop de tareas (Tauri/Rust)",
  'proj.desktop.description':
    "App desktop en formato de widget flotante: árbol de subtareas anidadas, offline-first con sincronización en la nube. Backend nativo en Rust (Tauri) con front en Next.js/React.",

  // Stack
  'stack.eyebrow': "03 — stack",
  'stack.heading': "Herramientas del día a día.",
  'stack.subtitle': "Tecnologías que uso para llevar un producto desde el primer commit hasta la producción.",
  'stack.groupFrontend': "Front-end",
  'stack.groupBackend': "Back-end & Datos",
  'stack.groupTools': "Herramientas & Deploy",

  // Experiência
  'xp.eyebrow': "04 — experiencia",
  'xp.heading': "Dónde trabajo.",
  'xp.subtitle': "Mi camino hasta aquí.",
  'xp.current': "· actual",
  'xp.open': "Abierto a nuevos desafíos",
  'role.nexit': "CTO & Cofundador",
  'role.santagroup': "Desarrollador Junior",
  'period.two': "2 años",
  'period.one': "1 año",

  // Contato
  'contact.eyebrow': "05 — contacto",
  'contact.heading': "¿Construimos algo juntos?",
  'contact.subtitle':
    "Abierto a trabajos freelance, proyectos y vacantes full-stack. Escríbeme por el canal que prefieras —respondo rápido.",
}

export const dict: Record<Lang, Dict> = { pt, en, es }
