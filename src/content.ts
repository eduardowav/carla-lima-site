/**
 * Todo o conteúdo do site fica aqui.
 * Para mudar um preço, um texto ou adicionar um vídeo, edite só este arquivo.
 */

export const contato = {
  nome: 'Carla Lima',
  cargo: 'Storymaker · Videomaker mobile',
  cidade: 'Belém/PA',
  whatsapp: '5591992413665',
  whatsappExibicao: '(91) 99241-3665',
  instagram: 'by.carlalima',
}

/**
 * Vídeos: coloque o arquivo .mp4 em `public/videos/` e escreva o caminho
 * no campo `video` (ex.: '/videos/showreel.mp4'). Sem vídeo, o card mostra
 * "Vídeo em breve". O `poster` é a imagem que aparece antes do play.
 */
export type Video = {
  titulo: string
  legenda: string
  video?: string
  poster?: string
}

export const showreel: Video = {
  titulo: 'Showreel',
  legenda: 'Os melhores momentos em 40 segundos',
  video: undefined, // ex.: '/videos/showreel.mp4'
}

export const tiposDeEvento = [
  'Casamentos',
  '15 anos',
  'Aniversários',
  'Corporativo',
  'Ações promocionais',
]

export const trabalhos: Video[] = [
  { titulo: 'Casamento', legenda: 'Stories + Reel' },
  { titulo: '15 anos', legenda: 'Stories em tempo real' },
  { titulo: 'Corporativo', legenda: 'Ação promocional' },
  { titulo: 'Bastidores', legenda: 'Como é no dia' },
]

export const passos = [
  {
    titulo: 'Antes',
    texto: 'Conversamos sobre o evento, os momentos que não podem faltar e o estilo que você quer.',
  },
  {
    titulo: 'Durante',
    texto: 'Chegada, decoração, detalhes, emoção, pista cheia. Cada Story com uma função na narrativa.',
  },
  {
    titulo: 'Depois',
    texto: 'Vídeo editado entregue no prazo combinado, pronto para postar.',
  },
]

export const inclui = [
  'Captação vertical',
  'Publicação ao vivo',
  'Edição mobile',
  'Narrativa nos Stories',
  'Ambiente e detalhes',
  'Pessoas e bastidores',
]

export type Pacote = {
  nome: string
  descricao: string
  preco: number
  precoCheio?: number
  destaque?: string
}

export const pacotes: Pacote[] = [
  { nome: 'Stories + Vídeo', descricao: 'Stories 2h + Reel Essencial', preco: 400, precoCheio: 450 },
  { nome: 'Festa Completa', descricao: 'Stories 3h + Reel Essencial', preco: 450, precoCheio: 500, destaque: 'Favorito' },
  { nome: 'Festa Na Hora', descricao: 'Stories 3h + Reel Na Hora, entregue durante a festa', preco: 540, precoCheio: 600 },
]

export const avulsos = [
  { nome: 'Stories em tempo real', detalhe: '1h a 3h', preco: 'a partir de R$150' },
  { nome: 'Reel Essencial', detalhe: 'entrega em até 24h', preco: 'R$250' },
  { nome: 'Reel Na Hora', detalhe: 'entregue na festa', preco: 'R$350' },
]

export const bomSaber = [
  'Seu evento tem outro formato? Monto um pacote sob medida.',
  'Deslocamento sob consulta, conforme a região.',
  '50% de sinal garante a data. O restante, no dia do evento.',
]

/**
 * Depoimentos: a seção só aparece no site quando houver pelo menos um.
 * Use falas reais, com autorização do cliente.
 */
export type Depoimento = { texto: string; nome: string; evento: string }

export const depoimentos: Depoimento[] = [
  // { texto: 'A Carla fez a gente reviver a festa no dia seguinte!', nome: 'Ana e João Pedro', evento: 'Casamento' },
]

export const anoDosValores = 2026
