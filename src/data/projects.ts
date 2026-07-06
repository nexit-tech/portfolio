// ============================================================================
//  Projetos em destaque — edite/ordene à vontade.
//  Os TEXTOS (subtitle/description) ficam no dicionário i18n em src/i18n/dict.ts,
//  buscados por `id`: proj.<id>.subtitle e proj.<id>.description (PT · EN · ES).
//  Aqui ficam só os dados que não mudam por idioma: links, tags, imagens e cor.
//
//  images: mockups no Cloudflare R2 (asset('nome.png')). O card se pinta com a
//          cor `bg` (hex do fundo do mockup) — leia com o script de amostragem
//          e cole aqui. Sem `bg`, o card usa o tom do degradê preto→branco.
// ============================================================================
import { asset } from '../cdn'

export type Project = {
  id: string // casa com as chaves do dicionário (proj.<id>.subtitle / .description)
  title: string // nome do produto — não é traduzido
  tags: string[]
  bg?: string // cor de fundo do card = fundo do mockup (hex). Sem isso, usa o degradê.
  repo?: string
  live?: string
  images?: string[]
}

export const projects: Project[] = [
  {
    id: 'nextrip',
    title: 'NexTrip',
    tags: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe'],
    bg: '#0d0d0d',
    live: 'https://www.nextrip.club',
    images: [asset('nextrip.png')],
  },
  {
    id: 'lhama',
    title: 'Lhama Club',
    tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind', 'Supabase', 'Recharts'],
    bg: '#2c2c2c',
    live: 'https://lhama-club-lp.vercel.app',
    images: [asset('lhama-club.png')],
  },
  {
    id: 'porquinhos',
    title: '3 Porquinhos Delivery',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Electron', 'WhatsApp'],
    bg: '#5a5a5a',
    live: 'https://delivery.tresporquinhos.com/pedido',
    repo: 'https://github.com/nexit-tech/3-PORQUINHOS-DELIVERY',
    images: [asset('3-porquinhos.png')],
  },
  {
    id: 'pousada',
    title: 'Pousada Vila Praiana',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Realtime', 'Tailwind'],
    bg: '#6c6c6c',
    live: 'https://pousada-vila-praiana.vercel.app',
    repo: 'https://github.com/nexit-tech/POUSADA-VILA-PRAIANA',
    images: [asset('pousada-vila-praiana.png')],
  },
  {
    id: 'zappoupe',
    title: 'ZapPoupe',
    tags: ['Next.js', 'React 19', 'TypeScript', 'Supabase', 'Server Actions'],
    bg: '#858484',
    live: 'https://www.zappoupe.com.br',
    repo: 'https://github.com/zappoupe/v0-zap-poupe-financial-assistant',
    images: [asset('zappoupe.png')],
  },
  {
    id: 'iainsta',
    title: 'IA de Instagram',
    tags: ['IA', 'OpenAI', 'Instagram API', 'Automação'],
    live: 'https://instagram.com/santagroup.gg',
    images: [asset('santagroup-ia.png')],
  },
  {
    id: 'nexit',
    title: 'Nexit Tech',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'GSAP', 'IA'],
    bg: '#d7d6d6',
    live: 'https://www.nexit.tech',
    repo: 'https://github.com/nexit-tech/LandingPage-NEXIT',
    images: [asset('nexit.png')],
  },
  {
    id: 'desktop',
    title: 'Desktop Tasks',
    tags: ['Tauri', 'Rust', 'Next.js', 'TypeScript', 'Supabase'],
    repo: 'https://github.com/nexit-tech/desktop-tasks',
    images: [asset('desktop-tasks.png')],
  },
]
