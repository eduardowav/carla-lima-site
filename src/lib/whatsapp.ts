import { contato } from '../content'

/** Link do WhatsApp da Carla, com mensagem pronta opcional. */
export function linkWhatsApp(mensagem?: string): string {
  const base = `https://wa.me/${contato.whatsapp}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

export const mensagemOrcamento =
  'Oi, Carla! Vi seu site e queria um orçamento para o meu evento. A data é ___.'

export function mensagemPacote(nomeDoPacote: string): string {
  return `Oi, Carla! Vi o pacote ${nomeDoPacote} no site e queria ver a disponibilidade para o dia ___.`
}

export const linkInstagram = `https://instagram.com/${contato.instagram}`

export function formatarPreco(valor: number): string {
  return `R$${valor.toLocaleString('pt-BR')}`
}
