// ============================================================================
//  CDN — imagens hospedadas no Cloudflare R2.
//  Trocou de bucket/domínio? Muda só o CDN aqui que tudo acompanha.
// ============================================================================
export const CDN = 'https://pub-b3b3016181a24f92968f39f694e41030.r2.dev'

/** Monta a URL pública de um arquivo no R2. Ex.: asset('nextrip.png') */
export const asset = (file: string) => `${CDN}/${file}`
