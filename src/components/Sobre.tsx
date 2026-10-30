import { inclui } from '../content'
import { Container, TituloSecao } from './Secao'
import monograma from '../assets/monograma-branco.webp'

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="bg-vinho-escuro py-16 text-creme lg:py-28">
      <Container className="flex flex-wrap items-center gap-10 lg:gap-24">
        <div className="mx-auto flex max-w-[320px] min-w-0 flex-[0_1_320px] justify-center">
          <img src={monograma} alt="Monograma Carla Lima" className="w-full max-w-[300px]" loading="lazy" />
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
          <TituloSecao rotulo="Sobre" claro id="titulo-sobre">
            Prazer, <i className="font-normal text-rosado">Carla Lima.</i>
          </TituloSecao>
          <p className="text-[clamp(1.06rem,1.5vw,1.2rem)] text-creme/90">
            Meu trabalho é registrar cada momento e detalhe do seu evento enquanto você vive o seu grande dia. Eu
            observo, gravo e transformo esses pequenos instantes em vídeos para você reviver cada emoção depois.
          </p>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-2.5 p-0">
            {inclui.map((item) => (
              <li key={item} className="rounded-full border border-creme/35 px-4 py-2 text-[15px]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
