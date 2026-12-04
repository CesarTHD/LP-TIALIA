import { site } from '../config/site'

/** Monta o link wa.me com mensagem pré-preenchida (número centralizado em site.ts). */
export function buildWhatsAppUrl(message: string = site.contact.whatsapp.defaultMessage) {
  const number = site.contact.whatsapp.number.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
