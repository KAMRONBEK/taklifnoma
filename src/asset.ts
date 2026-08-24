/**
 * Fayl manzilini sayt joylashgan papkaga moslaydi.
 * GitHub Pages'da sayt `/taklifnoma/` ichida turadi — shuning uchun
 * config'dagi '/invites/...' yo'llari shu yerda to'ldiriladi.
 */
export function asset(path: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path
}
