import { anoDosValores, avulsos, bomSaber, pacotes, type Pacote } from '../content'
import { formatarPreco, linkWhatsApp, mensagemPacote } from '../lib/whatsapp'
import { Container, TituloSecao } from './Secao'
import { IconeSeta } from './Icones'

function CardPacote({ pacote }: { pacote: Pacote }) {
  const destaque = Boolean(pacote.destaque)

  return (
    <article
      className={`flex flex-col gap-3.5 rounded-[28px] p-8 ${
        destaque ? 'bg-vinho text-creme' : 'border-[1.5px] border-vinho/20 bg-creme-claro text-vinho-escuro'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h3 className={`m-0 text-[22px] font-semibold ${destaque ? '' : 'text-vinho'}`}>{pacote.nome}</h3>
        {pacote.destaque && (
          <span className="rounded-full bg-creme px-3 py-1 font-mono text-xs font-medium tracking-[0.14em] text-vinho uppercase">
            {pacote.destaque}
          </span>
        )}
      </div>
      <p className={`m-0 ${destaque ? 'text-creme/90' : 'text-texto'}`}>{pacote.descricao}</p>

      <div className="mt-auto flex items-baseline gap-3 pt-4">
        <span className={`font-serif text-[52px] leading-none font-semibold ${destaque ? '' : 'text-vinho'}`}>
          {formatarPreco(pacote.preco)}
        </span>
        {pacote.precoCheio && (
          <s className={`text-base ${destaque ? 'text-rosado' : 'text-texto-suave'}`}>
            <span className="sr-only">de </span>
            {formatarPreco(pacote.precoCheio)}
          </s>
        )}
      </div>

      <a
        href={linkWhatsApp(mensagemPacote(pacote.nome))}
        className={`mt-2 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full font-semibold no-underline transition-colors ${
          destaque
            ? 'bg-creme text-vinho hover:bg-rosado'
            : 'border-[1.5px] border-vinho text-vinho hover:bg-vinho hover:text-creme'
        }`}
      >
        Quero esse
        <span className="sr-only">: pacote {pacote.nome}</span>
        <IconeSeta />
      </a>
    </article>
  )
}

export function Pacotes() {
  return (
    <section id="pacotes" aria-labelledby="titulo-pacotes" className="papel py-16 lg:py-28">
      <Container className="flex flex-col gap-11">
        <TituloSecao rotulo={`Pacotes ${anoDosValores}`} id="titulo-pacotes">
          Tudo junto, <i className="font-normal">com condição especial.</i>
        </TituloSecao>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {pacotes.map((pacote) => (
            <CardPacote key={pacote.nome} pacote={pacote} />
          ))}
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-7 border-t-[1.5px] border-vinho/20 pt-8">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5">
            <span className="font-mono text-[13px] tracking-[0.2em] text-vinho-suave uppercase">Também por partes</span>
            {avulsos.map((item) => (
              <div key={item.nome} className="flex justify-between gap-4 border-b border-vinho/15 pb-2.5">
                <span>
                  {item.nome} <span className="text-[15px] text-texto-suave">· {item.detalhe}</span>
                </span>
                <b className="font-semibold whitespace-nowrap text-vinho">{item.preco}</b>
              </div>
            ))}
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3 text-texto">
            <span className="font-mono text-[13px] tracking-[0.2em] text-vinho-suave uppercase">Bom saber</span>
            {bomSaber.map((linha) => (
              <span key={linha}>{linha}</span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
