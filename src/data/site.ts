// ============================================================================
//  Conteúdo do portfólio — edite AQUI para atualizar textos, contatos e stack.
//  (Os projetos ficam em ./projects.ts)
// ============================================================================

export const site = {
  name: 'Nathan Rodrigues',
  role: 'Desenvolvedor Full-Stack',
  location: 'Arraial do Cabo · RJ',
  brand: 'nexit.tech',

  // Capa editorial (hero) — a palavra gigante e o rótulo do topo
  cover: {
    wordmark: 'Portfolio', // a palavra gigante da capa (preenche a largura da tela)
    role: 'Full-Stack Developer', // função, abaixo do nome no topo
  },

  // Bio da seção "Sobre" (cada item é um parágrafo)
  bio: [
    'Prazer, me chamo Nathan Rodrigues, tenho 23 anos e sou entusiasta de software na veia. Comecei a programar por paixão — aquele hobby que vira madrugada — e a paixão acabou virando profissão. Por isso faço com gosto: todo dia é fazer o que eu amo.',
    'Construo de tudo — apps mobile, sites, automações, bots, sistemas inteiros. Não curto me prender a uma caixinha: se dá pra tirar do papel, eu topo. E faço porque genuinamente gosto — amo ver uma ideia virar algo que funciona de verdade.',
    'Se eu tivesse que me resumir, seria em uma palavra: persistência. Sou empenhado e trabalho duro até a coisa ficar completa — não largo pela metade e não desisto. No fim é isso: alguém que ama o que faz e não sossega enquanto não fica pronto.',
  ],

  // Contatos
  contacts: {
    email: 'nathanalfa00@gmail.com',
    github: 'https://github.com/nexit-tech',
    linkedin: '', // opcional: cole a URL do LinkedIn p/ ativar o botão
    whatsapp: 'https://wa.me/5522998151575', // +55 22 99815-1575
    phone: '+55 22 99815-1575',
  },

  // Números da seção "Sobre"
  stats: [
    { k: '30+', v: 'repositórios' },
    { k: '3+', v: 'sistemas no ar' },
    { k: 'nexit.tech', v: 'fundador', href: 'https://www.nexit.tech' },
  ] as { k: string; v: string; href?: string }[],

  // Experiência (timeline) — mais recente primeiro
  experience: [
    { company: 'Nexit Tech', role: 'CTO & Co-fundador', period: '2 anos', current: true },
    { company: 'Santagroup', role: 'Desenvolvedor Júnior', period: '1 ano', current: true },
  ],
}

export const stack = [
  {
    group: 'Front-end',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'React Router'],
  },
  {
    group: 'Back-end & Dados',
    items: ['Supabase', 'PostgreSQL + RLS', 'Node.js', 'Python', 'Edge Functions', 'REST'],
  },
  {
    group: 'Ferramentas & Deploy',
    items: ['Git & GitHub', 'Vercel', 'Stripe', 'Resend', 'Flutter / Dart', 'Figma'],
  },
]
