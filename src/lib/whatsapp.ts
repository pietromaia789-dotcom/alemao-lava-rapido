import { business } from '../config/business'

/** Link do WhatsApp com a mensagem padrão (ou uma mensagem personalizada). */
export function whatsappLink(message: string = business.whatsappMessage): string {
  return `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(message)}`
}

export const telLink = `tel:${business.phone.e164}`
