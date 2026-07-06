// ============================================================================
//  Conteúdo do portfólio — dados que NÃO mudam por idioma (nome, contatos,
//  links, marca). Os TEXTOS traduzíveis ficam em src/i18n/dict.ts.
//  Os projetos ficam em ./projects.ts
// ============================================================================

export const site = {
  name: 'Nathan Rodrigues',
  brand: 'nexit.tech',

  // Contatos
  contacts: {
    email: 'nathanalfa00@gmail.com',
    github: 'https://github.com/nexit-tech',
    linkedin: '', // opcional: cole a URL do LinkedIn p/ ativar o botão
    whatsapp: 'https://wa.me/5522998151575', // +55 22 99815-1575
    phone: '+55 22 99815-1575',
  },

  // Bio da seção "Sobre" — cada chave é um parágrafo (texto em dict.ts)
  bioKeys: ['about.bio0', 'about.bio1', 'about.bio2'],

  // Números da seção "Sobre" — k = número (fixo), tKey = rótulo traduzível
  stats: [
    { k: '30+', tKey: 'about.statRepos' },
    { k: '10+', tKey: 'about.statLive' },
    { k: 'nexit.tech', tKey: 'about.statFounder', href: 'https://www.nexit.tech' },
  ] as { k: string; tKey: string; href?: string }[],

  // Experiência (timeline) — mais recente primeiro. role/period traduzíveis via chave.
  experience: [
    { company: 'Nexit Tech', roleKey: 'role.nexit', periodKey: 'period.two', current: true },
    { company: 'Santagroup', roleKey: 'role.santagroup', periodKey: 'period.one', current: true },
  ],
}
