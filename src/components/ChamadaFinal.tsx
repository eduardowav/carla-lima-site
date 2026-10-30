import { anoDosValores, contato } from '../content'
import { linkInstagram, linkWhatsApp, mensagemOrcamento } from '../lib/whatsapp'
import { IconeInstagram, IconeWhatsApp } from './Icones'
import monograma from '../assets/monograma-branco.webp'

export function ChamadaFinal() {
  return (
    <>
      <section
        id="contato"
        aria-labelledby="titulo-contato"
        className="relative isolate overflow-hidden bg-vinho px-5 py-20 text-creme lg:py-32"
      >
        <img
          src={monograma}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute -right-28 -bottom-20 -z-10 w-[640px] max-w-[90%] opacity-[0.08]"
        />
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center">
          <h2 id="titulo-contato" className="font-serif text-[clamp(2.6rem,5.4vw,5rem)] leading-none font-medium">
            Vamos eternizar <i className="font-normal text-rosado">o seu evento?</i>
          </h2>
          <p className="text-[clamp(1.06rem,1.5vw,1.25rem)] text-creme/90">
            Me chama para ver a disponibilidade da sua data.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a
              href={linkWhatsApp(mensagemOrcamento)}
              className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-creme px-7 font-semibold text-vinho-escuro no-underline transition-colors hover:bg-rosado"
            >
              <IconeWhatsApp />
              {contato.whatsappExibicao}
            </a>
            <a
              href={linkInstagram}
              className="inline-flex min-h-14 items-center gap-2.5 rounded-full border-[1.5px] border-creme/50 px-7 font-semibold text-creme no-underline transition-colors hover:border-creme"
            >
              <IconeInstagram />@{contato.instagram}
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-vinho-escuro px-5 py-6 text-rosado">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-2.5 text-sm">
          <span>
            {contato.nome} · Storymaker · {contato.cidade}
          </span>
          <span>Valores válidos para {anoDosValores}</span>
        </div>
      </footer>
    </>
  )
}
