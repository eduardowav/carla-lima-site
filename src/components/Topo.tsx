import { contato, showreel } from '../content'
import { linkWhatsApp, mensagemOrcamento } from '../lib/whatsapp'
import { Container } from './Secao'
import { IconeSeta, IconeWhatsApp } from './Icones'
import monograma from '../assets/monograma-branco.webp'
import fotoCarla from '../assets/foto-carla.webp'

export function Topo() {
  return (
    <header className="papel">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
        <a href="#inicio" className="flex items-center gap-3 text-vinho-escuro no-underline">
          <span className="flex size-12 flex-none items-center justify-center rounded-full bg-vinho">
            <img src={monograma} alt="" className="w-8" />
          </span>
          <span className="font-serif text-[28px] leading-none italic">{contato.nome}</span>
        </a>
        <a
          href={linkWhatsApp(mensagemOrcamento)}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-vinho px-5 text-[15px] font-semibold text-vinho no-underline transition-colors hover:bg-vinho hover:text-creme"
        >
          <IconeWhatsApp className="size-[18px]" />
          Orçamento
        </a>
      </Container>

      <Container className="flex flex-wrap items-center gap-10 pt-6 pb-14 lg:gap-24 lg:pt-16 lg:pb-28">
        <section id="inicio" aria-labelledby="titulo-inicio" className="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
          <span className="font-mono text-sm tracking-[0.22em] text-vinho-suave uppercase">
            Storymaker · {contato.cidade}
          </span>
          <h1
            id="titulo-inicio"
            className="font-serif text-[clamp(2.9rem,6.2vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.015em] text-vinho"
          >
            Enquanto você vive a festa, <i className="font-normal text-vinho-suave">eu conto a história dela.</i>
          </h1>
          <p className="max-w-[520px] text-[clamp(1.06rem,1.5vw,1.25rem)] text-texto">
            Registro seu evento em tempo real, 100% pelo celular: Stories publicados na hora e vídeos editados. Seus
            convidados acompanham tudo, inclusive quem não pôde estar lá.
          </p>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <a
              href={linkWhatsApp(mensagemOrcamento)}
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-vinho px-7 font-semibold text-creme no-underline transition-colors hover:bg-vinho-escuro"
            >
              Pedir orçamento no WhatsApp
              <IconeSeta />
            </a>
            <a
              href="#pacotes"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-[1.5px] border-vinho/35 px-7 font-semibold text-vinho no-underline transition-colors hover:border-vinho"
            >
              Ver pacotes
            </a>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[380px] min-w-0 flex-[0_1_380px]">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[40px] border-[10px] border-vinho-escuro bg-vinho-escuro">
            {showreel.video ? (
              <video
                className="size-full rounded-[30px] object-cover"
                src={showreel.video}
                poster={showreel.poster ?? fotoCarla}
                controls
                playsInline
                preload="none"
                aria-label={showreel.legenda}
              />
            ) : (
              <img
                src={fotoCarla}
                alt="Carla Lima gravando um evento com o celular"
                className="size-full rounded-[30px] object-cover"
              />
            )}
            <span className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-vinho px-3.5 py-1.5 font-mono text-[13px] font-medium tracking-[0.12em] text-creme">
              <span className="size-2 rounded-full bg-creme" aria-hidden="true" />
              AO VIVO
            </span>
          </div>
        </div>
      </Container>
    </header>
  )
}
